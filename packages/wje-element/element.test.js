import { expect, nextFrame, oneEvent, waitUntil } from '@open-wc/testing';
import sinon from 'sinon';
import WJElement from '../../dist/wje-element.js';

class LifecycleSample extends WJElement {
    static get cssStyleSheet() { return ''; }

    setupAttributes() { this.isShadowRoot = 'open'; }

    draw() {
        const node = document.createElement('span');
        node.textContent = 'Ready';
        return node;
    }
}
LifecycleSample.define('wje-lifecycle-sample');

describe('WJElement render recovery', () => {
    let element;
    let log;

    beforeEach(() => {
        element = document.createElement('wje-lifecycle-sample');
        log = sinon.stub(console, 'error');
    });

    afterEach(() => {
        sinon.restore();
        element.remove();
    });

    /** A recovered element must mount content and complete a fresh update. */
    async function retry() {
        const previous = element.updateComplete;
        element.refresh();
        expect(element.updateComplete).not.to.equal(previous);
        await element.updateComplete;
        expect(element.drawingStatus).to.equal(element.drawingStatuses.DONE);
        expect(element.shadowRoot.textContent).to.equal('Ready');
        expect(element.style.visibility).to.equal('');
    }

    for (const hook of ['beforeDraw', 'draw', 'afterDraw']) {
        for (const mode of ['throw', 'reject']) {
            it(`releases visibility and updateComplete after ${hook} ${mode}, then renders on retry`, async () => {
                const failure = new Error(hook);
                const stub = sinon.stub(element, hook);
                if (mode === 'throw') stub.throws(failure);
                else stub.rejects(failure);

                const initial = element.updateComplete;
                document.body.append(element);
                expect(element.style.visibility).to.equal('hidden');
                await initial;
                expect(log.calledOnce).to.be.true;
                expect(log.firstCall.args).to.deep.equal(['Render failed for <wje-lifecycle-sample>.']);
                expect(element.hidden).to.be.false;
                expect(element.style.visibility).to.equal('');
                expect(getComputedStyle(element).visibility).to.equal('visible');
                expect(element.shadowRoot.textContent).to.equal(hook === 'afterDraw' ? 'Ready' : '');
                stub.restore();
                await retry();
            });
        }
    }

    it('recovers when synchronous attribute setup fails on connection', async () => {
        const setup = sinon.stub(element, 'setupAttributes').throws(new Error('setup'));
        document.body.append(element);
        await element.updateComplete;
        expect(element.style.visibility).to.equal('');
        expect(log.calledOnce).to.be.true;
        setup.restore();
        await retry();
    });

    it('releases the render lock after a redraw cleanup error and retains the previous content', async () => {
        document.body.append(element);
        await element.updateComplete;
        const previous = element.shadowRoot.firstChild;
        const cleanup = sinon.stub(element, 'beforeRedraw').throws(new Error('cleanup'));
        element.refresh();
        await element.updateComplete;
        expect(element.shadowRoot.firstChild).to.equal(previous);
        expect(log.calledOnce).to.be.true;
        cleanup.restore();
        await retry();
        expect(element.shadowRoot.firstChild).not.to.equal(previous);
    });

    it('preserves application visibility before and after the first connection', async () => {
        element.style.setProperty('visibility', 'hidden', 'important');
        element.hidden = true;
        const draw = sinon.stub(element, 'draw').rejects(new Error('draw'));
        document.body.append(element);
        await element.updateComplete;
        expect(element.style.visibility).to.equal('hidden');
        expect(element.style.getPropertyPriority('visibility')).to.equal('important');
        expect(element.hidden).to.be.true;
        draw.restore();
        element.hidden = false;
        element.style.visibility = 'visible';
        element.refresh();
        await element.updateComplete;
        expect(element.style.visibility).to.equal('visible');
        element.remove();
        expect(element.style.visibility).to.equal('visible');
        document.body.append(element);
        await element.updateComplete;
        expect(element.style.visibility).to.equal('visible');
    });

    it('keeps a visibility change made during a failed render and forgets the old value', async () => {
        const pending = sinon.promise();
        const draw = sinon.stub(element, 'draw').returns(pending);
        element.style.visibility = 'visible';
        document.body.append(element);
        await waitUntil(() => draw.calledOnce);
        element.style.setProperty('visibility', 'hidden', 'important');
        pending.reject(new Error('draw'));
        await element.updateComplete;
        expect(log.calledOnce).to.be.true;
        expect(element.style.visibility).to.equal('hidden');
        expect(element.style.getPropertyPriority('visibility')).to.equal('important');

        element.remove();
        draw.restore();
        element.style.removeProperty('visibility');
        document.body.append(element);
        await element.updateComplete;
        expect(element.style.visibility).to.equal('');
    });

    it('does not reinstate a visibility declaration removed before disconnect', async () => {
        element.style.visibility = 'hidden';
        document.body.append(element);
        element.style.removeProperty('visibility');
        element.remove();
        await element.updateComplete;
        expect(element.style.visibility).to.equal('');
    });

    it('recovers from an error with no shadow root and preserves light DOM until retry', async () => {
        element.setupAttributes = () => {};
        element.textContent = 'Original';
        const draw = sinon.stub(element, 'draw').rejects(new Error('draw'));
        document.body.append(element);
        await element.updateComplete;
        expect(element.style.visibility).to.equal('');
        expect(element.textContent).to.equal('Original');
        draw.restore();
        element.refresh();
        await element.updateComplete;
        expect(element.textContent).to.equal('Ready');
    });

    it('keeps earlier waiters and coalesces retries requested during a pending draw', async () => {
        const first = sinon.promise();
        const draw = sinon.stub(element, 'draw');
        draw.onFirstCall().returns(first);
        draw.onSecondCall().returns('<span>Ready</span>');
        document.body.append(element);
        const initial = element.updateComplete;
        await waitUntil(() => draw.calledOnce);
        element.refresh();
        const retrying = element.updateComplete;
        element.refresh();
        await nextFrame();
        expect(draw.calledOnce).to.be.true;
        first.reject(new Error('first'));
        await Promise.all([initial, retrying, element.updateComplete]);
        expect(draw.calledTwice).to.be.true;
        expect(log.calledOnce).to.be.true;
        expect(element.style.visibility).to.equal('');
        expect(element.shadowRoot.textContent).to.equal('Ready');
    });

    it('allows a new request during afterDraw and ignores late completion of the older lifecycle', async () => {
        const old = sinon.promise();
        const current = sinon.promise();
        const after = sinon.stub(element, 'afterDraw');
        after.onFirstCall().returns(old);
        after.onSecondCall().returns(current);
        document.body.append(element);
        const initial = element.updateComplete;
        await waitUntil(() => after.calledOnce);
        element.refresh();
        await waitUntil(() => after.calledTwice);
        let done = false;
        element.updateComplete.then(() => { done = true; });
        old.resolve();
        await nextFrame();
        expect(done).to.be.false;
        current.resolve();
        await Promise.all([initial, element.updateComplete]);
        expect(done).to.be.true;
        expect(element.style.visibility).to.equal('');
    });

    it('removes the visible skeleton and restores the previous nodes on draw failure', async () => {
        document.body.append(element);
        await element.updateComplete;
        const original = element.shadowRoot.firstChild;
        element.skeleton = true;
        element.skeletonDelay = 0;
        element.renderSkeleton = () => '<i>Loading</i>';
        const pending = sinon.promise();
        const draw = sinon.stub(element, 'draw').returns(pending);
        const shown = oneEvent(element, 'wj-skeleton:show');
        const hide = sinon.spy();
        element.addEventListener('wj-skeleton:hide', hide);
        element.refresh();
        await shown;
        expect(element.shadowRoot.textContent).to.equal('Loading');
        pending.reject(new Error('draw'));
        await element.updateComplete;
        expect(element.shadowRoot.firstChild).to.equal(original);
        expect(hide.calledOnce).to.be.true;
        expect(element.style.visibility).to.equal('');
        expect(element.style.display).to.equal('');
        draw.restore();
        await retry();
    });

    it('releases temporary skeleton sizing so hidden still works after loading', async () => {
        element.skeleton = true;
        element.skeletonDelay = 0;
        element.skeletonMinDuration = 0;
        element.renderSkeleton = () => '<i>Loading</i>';
        const pending = sinon.promise();
        element.draw = () => pending;
        const shown = oneEvent(element, 'wj-skeleton:show');
        document.body.append(element);
        await shown;
        pending.resolve('<span>Ready</span>');
        await element.updateComplete;
        expect(element.style.display).to.equal('');
        element.hidden = true;
        expect(getComputedStyle(element).display).to.equal('none');
    });

    it('keeps application layout changes made while a skeleton is visible', async () => {
        element.style.display = 'block';
        element.style.setProperty('width', '0px', 'important');
        element.skeleton = true;
        element.skeletonDelay = 0;
        element.skeletonMinDuration = 0;
        element.renderSkeleton = () => '<i>Loading</i>';
        const pending = sinon.promise();
        element.draw = () => pending;
        const shown = oneEvent(element, 'wj-skeleton:show');
        document.body.append(element);
        await shown;
        expect(element.style.width).to.equal('100%');
        element.style.display = 'grid';
        pending.resolve('<span>Ready</span>');
        await element.updateComplete;
        expect(element.style.display).to.equal('grid');
        expect(element.style.width).to.equal('0px');
        expect(element.style.getPropertyPriority('width')).to.equal('important');
    });

    it('does not replace committed content when afterDraw fails after showing the skeleton', async () => {
        element.skeleton = true;
        element.skeletonDelay = 0;
        element.skeletonMinDuration = 0;
        element.renderSkeleton = () => '<i>Loading</i>';
        const pending = sinon.promise();
        element.draw = () => pending;
        element.afterDraw = async () => { throw new Error('afterDraw'); };
        const shown = oneEvent(element, 'wj-skeleton:show');
        document.body.append(element);
        await shown;
        pending.resolve('<span>Ready</span>');
        await element.updateComplete;
        expect(element.shadowRoot.textContent).to.equal('Ready');
        expect(element.style.visibility).to.equal('');
        expect(log.calledOnce).to.be.true;
    });

    for (const outcome of ['late', 'rejected']) {
        it(`keeps the final view when an asynchronous skeleton is ${outcome}`, async () => {
            const pending = sinon.promise();
            const placeholder = sinon.promise();
            element.skeleton = true;
            element.skeletonDelay = 0;
            element.renderSkeleton = sinon.stub().returns(placeholder);
            element.draw = () => pending;
            document.body.append(element);
            await waitUntil(() => element.renderSkeleton.calledOnce);
            if (outcome === 'rejected') placeholder.reject(new Error('placeholder'));
            pending.resolve('<span>Ready</span>');
            await element.updateComplete;
            if (outcome === 'late') placeholder.resolve('<i>Loading</i>');
            await nextFrame();
            expect(element.shadowRoot.textContent).to.equal('Ready');
            expect(element.style.visibility).to.equal('');
            expect(log.callCount).to.equal(outcome === 'rejected' ? 1 : 0);
        });
    }

    it('restores visibility on immediate removal and supports reconnecting the element', async () => {
        const draw = sinon.spy(element, 'draw');
        document.body.append(element);
        element.remove();
        expect(element.style.visibility).to.equal('');
        await element.updateComplete;
        await nextFrame();
        expect(draw.called).to.be.false;
        expect(element.drawingStatus).to.equal(element.drawingStatuses.DISCONNECTED);
        document.body.append(element);
        await element.updateComplete;
        expect(element.shadowRoot.textContent).to.equal('Ready');
        expect(element.style.visibility).to.equal('');
    });

    it('keeps an in-flight afterDraw and its waiters when moving between connected parents', async () => {
        const pending = sinon.promise();
        const after = sinon.stub(element, 'afterDraw').returns(pending);
        const cleanup = sinon.spy(element, 'componentCleanup');
        const done = sinon.spy();
        document.body.append(element);
        element.updateComplete.then(done);
        await waitUntil(() => after.calledOnce);
        const node = element.shadowRoot.firstChild;
        const target = document.createElement('section');
        document.body.append(target);
        try {
            target.append(element);
            await nextFrame();
            expect(done.called).to.be.false;
            expect(after.calledOnce).to.be.true;
            expect(cleanup.called).to.be.false;
            pending.resolve();
            await element.updateComplete;
            expect(done.calledOnce).to.be.true;
            expect(element.shadowRoot.firstChild).to.equal(node);
            expect(getComputedStyle(element).visibility).to.equal('visible');
        } finally {
            target.remove();
        }
        expect(cleanup.calledOnce).to.be.true;
    });

    it('clears the first skeleton on removal even if the next connection fails', async () => {
        const first = sinon.promise();
        const draw = sinon.stub(element, 'draw');
        draw.onFirstCall().returns(first);
        draw.onSecondCall().rejects(new Error('retry'));
        element.skeleton = true;
        element.skeletonDelay = 0;
        element.renderSkeleton = () => '<i>Loading</i>';
        const shown = oneEvent(element, 'wj-skeleton:show');
        document.body.append(element);
        await shown;
        element.remove();
        await element.updateComplete;
        expect(element.shadowRoot.childNodes).to.have.length(0);
        expect(element.style.display).to.equal('');
        document.body.append(element);
        await element.updateComplete;
        first.resolve('<span>Old</span>');
        await nextFrame();
        expect(log.calledOnce).to.be.true;
        expect(element.shadowRoot.childNodes).to.have.length(0);
        draw.restore();
        await retry();
    });

    it('preserves normal disconnect and reconnect hooks for a completed element', async () => {
        const draw = sinon.spy(element, 'draw');
        const cleanup = sinon.spy(element, 'componentCleanup');
        const before = sinon.spy(element, 'beforeDisconnect');
        const after = sinon.spy(element, 'afterDisconnect');
        document.body.append(element);
        await element.updateComplete;
        const old = element.shadowRoot.firstChild;
        const parent = document.createElement('section');
        document.body.append(parent);
        try {
            parent.append(element);
            await element.updateComplete;
            expect(before.calledOnce && after.calledOnce && cleanup.calledOnce).to.be.true;
            expect(draw.calledTwice).to.be.true;
            expect(element.shadowRoot.firstChild).not.to.equal(old);
            expect(getComputedStyle(element).visibility).to.equal('visible');
        } finally {
            parent.remove();
        }
    });

    it('does not restore old content into a detached element after a failed skeleton redraw', async () => {
        document.body.append(element);
        await element.updateComplete;
        const pending = sinon.promise();
        element.skeleton = true;
        element.skeletonDelay = 0;
        element.renderSkeleton = () => '<i>Loading</i>';
        const draw = sinon.stub(element, 'draw').returns(pending);
        const shown = oneEvent(element, 'wj-skeleton:show');
        element.refresh();
        await shown;
        element.remove();
        await element.updateComplete;
        pending.reject(new Error('detached'));
        await nextFrame();
        expect(element.shadowRoot.childNodes).to.have.length(0);
        expect(element.drawingStatus).to.equal(element.drawingStatuses.DISCONNECTED);
        draw.restore();
        document.body.append(element);
        await element.updateComplete;
        expect(element.shadowRoot.textContent).to.equal('Ready');
    });

    it('discards the result of a pending draw after reconnecting the same instance', async () => {
        const first = sinon.promise();
        const draw = sinon.stub(element, 'draw');
        draw.onFirstCall().returns(first);
        draw.onSecondCall().returns('<span>New</span>');
        document.body.append(element);
        const initial = element.updateComplete;
        await waitUntil(() => draw.calledOnce);
        element.remove();
        document.body.append(element);
        await Promise.all([initial, element.updateComplete]);
        first.resolve('<span>Old</span>');
        await nextFrame();
        expect(element.shadowRoot.textContent).to.equal('New');
        expect(element.style.visibility).to.equal('');
    });
});
