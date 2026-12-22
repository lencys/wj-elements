import { expect, fixture, html, nextFrame, oneEvent } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import sinon from 'sinon';
import '../../dist/wje-file-upload.js';

function oneEventWithTimeout(target, eventName, timeoutMs = 2000) {
  return Promise.race([
    oneEvent(target, eventName),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`Timed out waiting for event: ${eventName}`)), timeoutMs)
    ),
  ]);
}

describe('<wje-file-upload>', () => {
  it('renderuje základnú štruktúru (native wrapper, input, slot)', async () => {
    const el = await fixture(html`<wje-file-upload></wje-file-upload>`);

    expect(el.shadowRoot).to.exist;

    const native = el.shadowRoot.querySelector('.native-file-upload');
    expect(native).to.exist;

    const input = native.querySelector('input[type="file"]');
    expect(input).to.exist;
    expect(input.multiple).to.be.true;

    const slotItem = native.querySelector('slot[name="item"]');
    expect(slotItem).to.exist;

    const errorMessage = native.querySelector('.file-error');
    expect(errorMessage).to.exist;
    expect(errorMessage.hidden).to.be.true;

    const label = native.querySelector('.file-label');
    expect(label).to.exist;

    const button = native.querySelector('wje-button');
    expect(button).to.exist;

    expect(el.getAttribute('role')).to.equal('group');
    expect(input.getAttribute('aria-hidden')).to.equal('true');
  });

  it('nerenderuje tlačidlo, ak je nastavený atribút no-upload-button', async () => {
    const el = await fixture(html`<wje-file-upload no-upload-button></wje-file-upload>`);

    const native = el.shadowRoot.querySelector('.native-file-upload');
    const button = native.querySelector('wje-button');

    expect(button).to.not.exist;
  });

  it('sets label on upload button from label attribute', async () => {
    const el = await fixture(html`<wje-file-upload label="Upload files"></wje-file-upload>`);
    const native = el.shadowRoot.querySelector('.native-file-upload');
    const button = native.querySelector('wje-button');
    expect(button.getAttribute('label')).to.equal('Upload files');
  });

  it('keeps the picker button, its accessible name and its slot when the label changes', async () => {
    const el = await fixture(html`<wje-file-upload label="Choose a file"></wje-file-upload>`);
    const button = el.button;
    const slot = button.querySelector('slot[name="button"]');
    await button.updateComplete;
    expect(button.getAttribute('exportparts')).to.equal('native:upload-button-native');
    expect(button.native.getAttribute('aria-label')).to.equal('Choose a file');
    expect(slot.textContent).to.equal('Choose a file');

    const content = document.createElement('span');
    content.slot = 'button';
    content.textContent = 'Attach a photo';
    el.append(content);
    el.removeAttribute('label');
    await nextFrame();
    expect(slot.assignedElements()).to.deep.equal([content]);
    expect(button.native.hasAttribute('aria-label')).to.be.false;

    el.label = 'Choose a photo';
    expect(el.button).to.equal(button);
    expect(slot.assignedElements()).to.deep.equal([content]);
    expect(button.native.getAttribute('aria-label')).to.equal('Choose a photo');
    content.remove();
    el.removeAttribute('label');
    await nextFrame();
    const fallback = el.localizer.translate('wj.file.upload.button');
    expect(slot.textContent).to.equal(fallback);
    expect(button.native.getAttribute('aria-label')).to.equal(fallback);
  });

  it('uses the icon slot content inside one keyboard-operated picker and disables its native controls', async () => {
    const el = await fixture(html`
      <wje-file-upload disabled label="Add a photo">
        <span slot="button" aria-hidden="true">+</span>
      </wje-file-upload>
    `);
    const button = el.button;
    await button.updateComplete;
    const click = sinon.stub(el.fileInput, 'click');
    expect(el.disabled).to.be.true;
    expect(el.getAttribute('aria-disabled')).to.equal('true');
    expect(el.fileInput.disabled).to.be.true;
    expect(button.disabled).to.be.true;
    expect(button.native.disabled).to.be.true;
    expect(button.native.getAttribute('aria-label')).to.equal('Add a photo');
    button.click();
    el.focus();
    expect(button.native.matches(':focus')).to.be.false;
    expect(click.called).to.be.false;

    el.disabled = false;
    await nextFrame();
    expect(el.hasAttribute('disabled')).to.be.false;
    expect(el.getAttribute('aria-disabled')).to.equal('false');
    expect(el.fileInput.disabled).to.be.false;
    expect(button.native.disabled).to.be.false;
    el.focus();
    expect(button.native.matches(':focus')).to.be.true;
    await sendKeys({ press: 'Enter' });
    expect(click.calledOnce).to.be.true;
    el.setAttribute('disabled', '');
    expect(button.native.disabled).to.be.true;
    expect(button.native.matches(':focus')).to.be.false;
    button.click();
    expect(click.calledOnce).to.be.true;
  });

  it('rejects drops, late input events and direct additions without duplicating handlers on re-enable', async () => {
    const el = await fixture(html`<wje-file-upload auto-process-files="false" max-files="1"></wje-file-upload>`);
    const input = el.fileInput;
    const native = el.native;
    const selected = sinon.spy();
    const added = sinon.spy();
    const error = sinon.spy();
    el.addEventListener('wje-file-upload:files-selected', selected);
    el.addEventListener('wje-file-upload:files-added', added);
    el.addEventListener('wje-file-upload:error', error);
    const file = new File(['a'], 'photo.png', { type: 'image/png' });
    const transfer = new DataTransfer();
    transfer.items.add(file);

    native.dispatchEvent(new Event('dragenter'));
    native.dispatchEvent(new Event('dragenter'));
    expect(native.classList.contains('highlight')).to.be.true;
    el.disabled = true;
    expect(el.hasAttribute('disabled')).to.be.true;
    expect(native.classList.contains('highlight')).to.be.false;
    native.dispatchEvent(new Event('dragenter'));
    native.dispatchEvent(new Event('dragover'));
    expect(native.classList.contains('highlight')).to.be.false;
    const drop = new DragEvent('drop', { cancelable: true, dataTransfer: transfer });
    native.dispatchEvent(drop);
    expect(drop.defaultPrevented).to.be.true;
    input.files = transfer.files;
    input.dispatchEvent(new Event('change'));
    expect(input.value).to.equal('');
    el.addFilesToQueue([file]);
    expect(el._queuedFiles).to.be.empty;
    expect(selected.called || added.called || error.called).to.be.false;

    el.removeAttribute('disabled');
    el.disabled = true;
    el.disabled = false;
    await nextFrame();
    expect(el.fileInput).to.equal(input);
    native.dispatchEvent(new Event('dragenter'));
    native.dispatchEvent(new Event('dragleave'));
    expect(native.classList.contains('highlight')).to.be.false;
    // Clearing the previous selection also clears the input's live FileList.
    const reselected = new DataTransfer();
    reselected.items.add(file);
    input.files = reselected.files;
    input.dispatchEvent(new Event('change'));
    expect(selected.calledOnce).to.be.true;
    expect(added.calledOnce).to.be.true;
    expect(error.called).to.be.false;
    expect(el._queuedFiles).to.deep.equal([file]);
  });

  it('supports a disabled drop-only picker while keeping queued files removable and uploadable', async () => {
    const el = await fixture(html`
      <wje-file-upload no-upload-button auto-process-files="false"></wje-file-upload>
    `);
    const first = new File(['a'], 'first.png', { type: 'image/png' });
    const second = new File(['b'], 'second.png', { type: 'image/png' });
    const removed = sinon.spy();
    el.addEventListener('wje-file-upload:file-removed', removed);
    el.uploadFunction = sinon.stub().resolves({ file: second });
    el.addFilesToQueue([first, second]);

    el.disabled = true;
    el.native.dispatchEvent(new Event('drop', { cancelable: true }));
    expect(el.fileInput.disabled).to.be.true;
    expect(el.removeFile(first)).to.be.true;
    expect(removed.calledOnce).to.be.true;
    const uploaded = oneEventWithTimeout(el, 'wje-file-upload:files-uploaded');
    el.uploadFiles();
    await uploaded;
    expect(el.uploadFunction.calledOnce).to.be.true;
    expect(el.uploadedFiles[0].file).to.equal(second);
  });

  it('klik na tlačidlo vyvolá click na input[type=file]', async () => {
    const el = await fixture(html`<wje-file-upload></wje-file-upload>`);
    const native = el.shadowRoot.querySelector('.native-file-upload');

    const input = native.querySelector('input[type="file"]');
    const button = native.querySelector('wje-button');

    const clickSpy = sinon.spy(input, 'click');

    button.click();

    expect(clickSpy.calledOnce).to.be.true;
  });

  it('pri prekročení max-files vyhodí event file-upload:error a nespracuje súbory', async () => {
    const el = await fixture(
      html`<wje-file-upload max-files="1" auto-process-files="false"></wje-file-upload>`
    );

    const f1 = new File(['a'], 'a.txt', { type: 'text/plain' });
    const f2 = new File(['b'], 'b.txt', { type: 'text/plain' });

    const errorPromise = oneEventWithTimeout(el, 'wje-file-upload:error');

    el.addFilesToQueue([f1, f2]);

    const ev = await errorPromise;

    expect(ev.detail).to.include({
      code: 'MAX-FILES-EXCEEDED',
      maxFiles: el.maxFiles,
      attemptedToAdd: 2,
    });
    expect(ev.detail.allowedRemaining).to.equal(1);

    expect(el._queuedFiles).to.deep.equal([]);
  });

  it('pri počte súborov v limite vyhodí file-upload:files-added a naplní queue', async () => {
    const el = await fixture(
      html`<wje-file-upload max-files="3" auto-process-files="false"></wje-file-upload>`
    );

    const f1 = new File(['a'], 'a.txt', { type: 'text/plain' });
    const f2 = new File(['b'], 'b.txt', { type: 'text/plain' });

    const addedPromise = oneEventWithTimeout(el, 'wje-file-upload:files-added');

    el.addFilesToQueue([f1, f2]);

    const ev = await addedPromise;

    expect(ev.detail).to.have.length(2);
    expect(ev.detail[0].name).to.equal('a.txt');
    expect(ev.detail[1].name).to.equal('b.txt');

    expect(el._queuedFiles).to.have.length(2);
    expect(el._queuedFiles[0].name).to.equal('a.txt');
    expect(el._queuedFiles[1].name).to.equal('b.txt');
  });

  it('removeFile odstráni len pôvodný File a pri odoslaní zachová súbor s rovnakým názvom aj dátumom', async () => {
    const el = await fixture(html`<wje-file-upload auto-process-files="false"></wje-file-upload>`);
    const options = { type: 'image/png', lastModified: 1 };
    const first = new File(['a'], 'photo.png', options);
    const second = new File(['b'], 'photo.png', options);
    const removed = sinon.spy();
    el.addEventListener('wje-file-upload:file-removed', removed);
    el.uploadFunction = sinon.stub().resolves({ file: second });

    el.addFilesToQueue([first, second]);
    expect(el.removeFile(first)).to.be.true;
    expect(el.removeFile(first)).to.be.false;
    expect(removed.calledOnce).to.be.true;
    const [ev] = removed.firstCall.args;
    expect(ev.detail).to.equal(first);
    expect(ev.bubbles).to.be.true;
    expect(ev.composed).to.be.true;

    const uploaded = oneEventWithTimeout(el, 'wje-file-upload:files-uploaded');
    el.uploadFiles();
    await uploaded;
    expect(el.uploadFunction.calledOnce).to.be.true;
    expect(el.uploadFunction.firstCall.args[0]).to.equal(second);
    expect(el.removeFile(second)).to.be.false;
    expect(el.uploadedFiles[0].file).to.equal(second);
    expect(removed.calledOnce).to.be.true;
  });

  it('po prekročení max-files možno prílohu odobrať a vybrať rovnaký súbor znova', async () => {
    const el = await fixture(html`<wje-file-upload auto-process-files="false" max-files="1"></wje-file-upload>`);
    const file = new File(['a'], 'photo.png', { type: 'image/png' });
    const added = [];
    el.addEventListener('wje-file-upload:files-added', (event) => added.push(event.detail[0]));

    el.addFilesToQueue([file]);
    const rejected = new DataTransfer();
    rejected.items.add(file);
    el.fileInput.files = rejected.files;
    el.fileInput.dispatchEvent(new Event('change'));
    expect(el.errorMessage.hidden).to.be.false;
    expect(el.fileInput.value).to.equal('');
    expect(el.removeFile(added[0])).to.be.true;
    expect(el.errorMessage.hidden).to.be.true;

    const selected = new DataTransfer();
    selected.items.add(file);
    el.fileInput.files = selected.files;
    el.fileInput.dispatchEvent(new Event('change'));
    expect(added).to.have.length(2);
    expect(el.fileInput.value).to.equal('');
    expect(el.removeFile(added[1])).to.be.true;
  });

  it('prebiehajúci upload sa započíta do limitu a po dokončení nevymaže ďalšiu prílohu', async () => {
    const el = await fixture(html`<wje-file-upload auto-process-files="false" max-files="2"></wje-file-upload>`);
    const first = new File(['a'], 'first.png', { type: 'image/png' });
    const second = new File(['b'], 'second.png', { type: 'image/png' });
    el.uploadFunction = sinon.stub().resolves({ file: first });
    const uploaded = oneEventWithTimeout(el, 'wje-file-upload:files-uploaded');

    el.addFilesToQueue([first]);
    el.uploadFiles();
    expect(el.removeFile(first)).to.be.false;
    el.addFilesToQueue([second]);
    el.addFilesToQueue([second]);
    expect(el.errorMessage.hidden).to.be.false;
    await uploaded;
    expect(el.removeFile(second)).to.be.true;
    expect(el.removeFile(second)).to.be.false;
    expect(el.uploadFunction.calledOnce).to.be.true;
  });

  it('po zlyhaní uploadu uvoľní miesto pre ďalšiu prílohu', async () => {
    const el = await fixture(html`<wje-file-upload max-files="1"></wje-file-upload>`);
    const file = new File(['a'], 'photo.png', { type: 'image/png' });
    el.uploadFunction = sinon.stub().rejects(new Error('Upload failed'));
    const failed = oneEventWithTimeout(el, 'wje-file-upload:error');
    el.addFilesToQueue([file]);
    await failed;

    el.autoProcessFiles = false;
    el.addFilesToQueue([file]);
    expect(el.removeFile(file)).to.be.true;
  });

  it('pri nepovolenom type vyhodí wje-file-upload:error (INVALID-FILE-TYPE) a nezavolá uploadFunction', async function () {
    this.timeout(6000);

    const el = await fixture(html`
      <wje-file-upload auto-process-files="true" accepted-types="image/png"></wje-file-upload>
    `);

    const f1 = new File(['a'], 'a.txt', { type: 'text/plain' });

    const uploadStub = sinon.stub().resolves({ data: { ok: true } });
    el.uploadFunction = uploadStub;

    const errorPromise = oneEventWithTimeout(el, 'wje-file-upload:error', 4000);

    el.addFilesToQueue([f1]);

    const ev = await errorPromise;

    // detail môže byť Error alebo plain object – testujeme len kód
    const code = ev.detail?.code ?? ev.detail?.detail?.code;
    expect(code).to.equal('INVALID-FILE-TYPE');

    const errorMessage = el.shadowRoot.querySelector('.file-error');
    expect(errorMessage.hidden).to.be.false;
    expect(errorMessage.textContent).to.include('not supported');
    expect(errorMessage.textContent).to.include('image/png');

    expect(uploadStub.called).to.be.false;
  });

  it('pri prekroceni max-file-size vyhodí wje-file-upload:error (FILE-TOO-LARGE) a nezavolá uploadFunction', async function () {
    this.timeout(6000);

    // max-file-size v komponente porovnáva priamo s File.size (bytes), preto dáme veľmi malý limit
    const el = await fixture(html`
      <wje-file-upload auto-process-files="true" max-file-size="1" accepted-types="text/plain"></wje-file-upload>
    `);

    // komponent interpretuje max-file-size ako MB, takže vytvoríme súbor väčší než 1 MB
    const bigContent = 'a'.repeat(1024 * 1024 + 10);
    const f1 = new File([bigContent], 'big.txt', { type: 'text/plain' });

    const uploadStub = sinon.stub().resolves({ data: { ok: true } });
    el.uploadFunction = uploadStub;

    const errorPromise = oneEventWithTimeout(el, 'wje-file-upload:error', 4000);

    el.addFilesToQueue([f1]);

    const ev = await errorPromise;

    const code = ev.detail?.code ?? ev.detail?.detail?.code;
    expect(code).to.equal('FILE-TOO-LARGE');

    expect(uploadStub.called).to.be.false;
  });

  it('pri povolenom type (accepted-types) nevyhodí error a zavolá uploadFunction (happy path)', async function () {
    this.timeout(8000);

    const el = await fixture(html`
      <wje-file-upload auto-process-files="true" accepted-types="image/png"></wje-file-upload>
    `);

    const f1 = new File(['a'], 'a.png', { type: 'image/png' });

    const uploadStub = sinon.stub().resolves({ data: { name: f1.name, uploaded: true } });
    el.uploadFunction = uploadStub;

    const uploadedPromise = oneEventWithTimeout(el, 'wje-file-upload:files-uploaded', 6000);

    el.addFilesToQueue([f1]);

    const ev = await uploadedPromise;

    expect(uploadStub.calledOnce).to.be.true;
    const names = ev.detail.map((x) => x?.name ?? x?.data?.name ?? x?.file?.name);
    expect(names).to.include('a.png');
  });

  it('pri súbore v limite max-file-size nevyhodí error a upload prebehne', async function () {
    this.timeout(8000);

    // limit 1 MB, vytvoríme menší súbor
    const el = await fixture(html`
      <wje-file-upload auto-process-files="true" max-file-size="1" accepted-types="text/plain"></wje-file-upload>
    `);

    const smallContent = 'a'.repeat(1024 * 10); // ~10 KB
    const f1 = new File([smallContent], 'small.txt', { type: 'text/plain' });

    const uploadStub = sinon.stub().resolves({ data: { name: f1.name, uploaded: true } });
    el.uploadFunction = uploadStub;

    const uploadedPromise = oneEventWithTimeout(el, 'wje-file-upload:files-uploaded', 6000);

    el.addFilesToQueue([f1]);

    const ev = await uploadedPromise;

    expect(uploadStub.calledOnce).to.be.true;
    const names = ev.detail.map((x) => x?.name ?? x?.data?.name ?? x?.file?.name);
    expect(names).to.include('small.txt');
  });

  it('max-files zohľadní aj queued súbory (už niečo čaká v _queuedFiles)', async () => {
    const el = await fixture(
      html`<wje-file-upload max-files="2" auto-process-files="false"></wje-file-upload>`
    );

    const q1 = new File(['1'], 'q1.txt', { type: 'text/plain' });
    el._queuedFiles = [q1];

    const f2 = new File(['2'], 'f2.txt', { type: 'text/plain' });
    const f3 = new File(['3'], 'f3.txt', { type: 'text/plain' });

    // currentCount = 1 (queued) + 0 (uploaded) -> newTotal = 1 + 2 = 3 > 2
    const errorPromise = oneEventWithTimeout(el, 'wje-file-upload:error');

    el.addFilesToQueue([f2, f3]);

    const ev = await errorPromise;

    expect(ev.detail).to.include({
      code: 'MAX-FILES-EXCEEDED',
      maxFiles: el.maxFiles,
      attemptedToAdd: 2,
    });

    // queued sa nemá zmeniť, keďže pridané súbory boli odmietnuté
    expect(el._queuedFiles).to.deep.equal([q1]);
  });

  it('max-files zohľadní aj už nahrané súbory pri postupnom pridávaní po jednom', async () => {
    const el = await fixture(
      html`<wje-file-upload max-files="1" auto-process-files="false"></wje-file-upload>`
    );

    // simulujeme, že už je 1 súbor "nahraný" (stav komponentu)
    const already = new File(['x'], 'already.txt', { type: 'text/plain' });
    el.uploadedFiles = [{ file: already, data: { name: already.name }, item: null }];

    const f2 = new File(['y'], 'second.txt', { type: 'text/plain' });

    const errorPromise = oneEventWithTimeout(el, 'wje-file-upload:error');

    el.addFilesToQueue([f2]);

    const ev = await errorPromise;

    expect(ev.detail).to.include({
      code: 'MAX-FILES-EXCEEDED',
      maxFiles: el.maxFiles,
      attemptedToAdd: 1,
    });

    expect(el._queuedFiles).to.deep.equal([]);
  });

  it('pri zmazaní itemu (wje-file-upload-item:remove) sa zníži uploadedFiles a max-files následne pustí ďalší súbor', async () => {
    const el = await fixture(
      html`<wje-file-upload max-files="1" auto-process-files="false"></wje-file-upload>`
    );

    const f1 = new File(['a'], 'a.txt', { type: 'text/plain' });
    const f2 = new File(['b'], 'b.txt', { type: 'text/plain' });

    // simulujeme stav po úspešnom uploade 1 súboru
    el.uploadedFiles = [{ file: f1, data: { name: f1.name }, item: null }];
    expect(el.uploadedFiles).to.have.length(1);

    // remove event – detail je vždy File
    el.dispatchEvent(
      new CustomEvent('wje-file-upload-item:remove', { bubbles: true, composed: true, detail: f1 })
    );

    expect(el.uploadedFiles).to.have.length(0);

    // teraz by mal prejsť ďalší súbor (už nie je prekročený max-files)
    const addedPromise = oneEventWithTimeout(el, 'wje-file-upload:files-added');

    el.addFilesToQueue([f2]);

    const ev = await addedPromise;
    expect(ev.detail).to.have.length(1);
    expect(ev.detail[0].name).to.equal('b.txt');
  });

  it('pri autoProcessFiles=true zavolá uploadFunction pre každý súbor a vyhodí file-upload:files-uploaded', async function () {
    this.timeout(8000);
    const el = await fixture(html`
      <wje-file-upload
        max-files="3"
        auto-process-files="true"
        accepted-types="text/plain"
      ></wje-file-upload>
    `);
    // vypneme vnútornú validáciu typov, v tomto teste nás nezaujíma
    el.assertFilesValid = () => {};

    const f1 = new File(['a'], 'a.txt', { type: 'text/plain' });
    const f2 = new File(['b'], 'b.txt', { type: 'text/plain' });

    const uploadStub = sinon.stub().callsFake((file) => {
      return Promise.resolve({ data: { name: file.name, uploaded: true } });
    });

    el.uploadFunction = uploadStub;

    const allUploadedPromise = oneEventWithTimeout(el, 'wje-file-upload:files-uploaded', 6000);

    el.addFilesToQueue([f1, f2]);

    const ev = await allUploadedPromise;

    expect(uploadStub.callCount).to.equal(2);
    expect(uploadStub.getCall(0).args[0].name).to.equal('a.txt');
    expect(uploadStub.getCall(1).args[0].name).to.equal('b.txt');

    expect(ev.detail).to.have.length(2);
    // detail môže obsahovať buď čisté serverové dáta, alebo wrapper objekty – testujeme len, že sa tam objavia naše dáta
    const names = ev.detail.map((x) => x?.name ?? x?.data?.name ?? x?.file?.name);
    expect(names).to.include('a.txt');
    expect(names).to.include('b.txt');


    expect(el._queuedFiles).to.deep.equal([]);
  });

  it('pri výbere súborov cez input vyhodí wje-file-upload:files-selected', async () => {
    const el = await fixture(html`<wje-file-upload auto-process-files="false"></wje-file-upload>`);

    const native = el.shadowRoot.querySelector('.native-file-upload');
    expect(native).to.exist;

    const input = native.querySelector('input[type="file"]');
    expect(input).to.exist;

    const f1 = new File(['a'], 'a.txt', { type: 'text/plain' });
    const f2 = new File(['b'], 'b.txt', { type: 'text/plain' });

    const selectedPromise = oneEventWithTimeout(el, 'wje-file-upload:files-selected');

    // Simulujeme FileList na inpute (JSDOM nedovoľuje priamo nastaviť input.files)
    Object.defineProperty(input, 'files', {
      value: [f1, f2],
      configurable: true,
    });

    input.dispatchEvent(new Event('change'));

    const ev = await selectedPromise;

    expect(ev).to.exist;
    expect(ev.detail).to.have.length(2);
    expect(ev.detail[0].name).to.equal('a.txt');
    expect(ev.detail[1].name).to.equal('b.txt');
  });

  it('pri dropnutí súboru zruší default navigáciu a pridá súbor do queue', async () => {
    const el = await fixture(html`<wje-file-upload auto-process-files="false"></wje-file-upload>`);

    const native = el.shadowRoot.querySelector('.native-file-upload');
    const file = new File(['a'], 'drop.png', { type: 'image/png' });
    const dropEvent = new Event('drop', { bubbles: true, cancelable: true });

    Object.defineProperty(dropEvent, 'dataTransfer', {
      value: { files: [file] },
      configurable: true,
    });

    const addedPromise = oneEventWithTimeout(el, 'wje-file-upload:files-added');

    native.dispatchEvent(dropEvent);

    const ev = await addedPromise;

    expect(dropEvent.defaultPrevented).to.be.true;
    expect(ev.detail).to.have.length(1);
    expect(ev.detail[0].name).to.equal('drop.png');
    expect(el._queuedFiles).to.have.length(1);
    expect(el._queuedFiles[0].name).to.equal('drop.png');
  });

  [
    ['table.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'file-type-xls'],
    ['document.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'file-type-doc'],
    ['slides.ppt', 'application/vnd.ms-powerpoint', 'file-type-ppt'],
  ].forEach(([name, type, icon]) => {
    it(`pri MIME type ${type} vykreslí ikonku ${icon}`, async () => {
      const el = await fixture(html`<wje-file-upload></wje-file-upload>`);
      const file = new File(['a'], name, { type });
      const preview = el.createPreview(file);
      const previewIcon = preview.querySelector('wje-icon');

      expect(previewIcon).to.exist;
      expect(previewIcon.getAttribute('name')).to.equal(icon);
    });
  });

  it('pri prázdnom file.type fallbackne na príponu názvu súboru', async () => {
    const el = await fixture(html`<wje-file-upload></wje-file-upload>`);
    const file = new File(['a'], 'archive.xlsx', { type: '' });
    const preview = el.createPreview(file);
    const previewIcon = preview.querySelector('wje-icon');

    expect(previewIcon).to.exist;
    expect(previewIcon.getAttribute('name')).to.equal('file-type-xls');
  });

  it('resetFormState vyčistí fileList slot wrapper', async () => {
    const el = await fixture(html`<wje-file-upload></wje-file-upload>`);

    el.fileList.textContent = 'test';

    el.resetFormState();

    expect(el.fileList.textContent).to.equal('');
  });
});
