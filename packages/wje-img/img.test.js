import { expect, fixture, html } from '@open-wc/testing';
import { setBasePath } from '../../dist/base-path.js';
import '../../dist/wje-element.js';
import '../../dist/wje-img.js';

describe('<wje-img>', () => {
  let lastObserver = null;

  class TestIntersectionObserver {
    constructor(cb) {
      this.cb = cb;
      lastObserver = this;
    }
    observe(target) {
      this.target = target;
    }
    unobserve() {}
    disconnect() {}
  }

  const OriginalIntersectionObserver = window.IntersectionObserver;

  beforeEach(() => {
    window.IntersectionObserver = TestIntersectionObserver;
    lastObserver = null;
    setBasePath('');
  });

  afterEach(() => {
    window.IntersectionObserver = OriginalIntersectionObserver;
    lastObserver = null;
    setBasePath('');
  });

  it('renders native img element', async () => {
    const el = await fixture(html`<wje-img src="test.png" alt="Test"></wje-img>`);
    const native = el.context.querySelector('img');
    expect(native).to.exist;
    expect(native.getAttribute('alt')).to.equal('Test');
  });

  it('sets role img and aria-label on host from alt', async () => {
    const el = await fixture(html`<wje-img src="test.png" alt="Sample"></wje-img>`);
    await el.updateComplete;
    expect(el.getAttribute('role')).to.equal('img');
    expect(el.getAttribute('aria-label')).to.equal('Sample');
  });

  it('updates native alt and aria-label when alt changes', async () => {
    const el = await fixture(html`<wje-img src="test.png" alt="Old"></wje-img>`);
    await el.updateComplete;

    el.alt = 'New';
    await new Promise((resolve) => setTimeout(resolve, 0));

    const native = el.context.querySelector('img');
    expect(native.getAttribute('alt')).to.equal('New');
    expect(el.getAttribute('aria-label')).to.equal('New');
  });

  it('keeps loader src until image enters viewport by default', async () => {
    const el = await fixture(
      html`<wje-img src="test.png" loader="loader.png" alt="Test"></wje-img>`
    );
    const native = el.context.querySelector('img');
    expect(native).to.exist;
    expect(lastObserver).to.exist;
    expect(native.getAttribute('src')).to.equal('loader.png');

    // Not intersecting -> still loader
    lastObserver.cb([{ isIntersecting: false, target: native }], lastObserver);
    expect(native.getAttribute('src')).to.equal('loader.png');

    // Intersecting -> swap to real src
    lastObserver.cb([{ isIntersecting: true, target: native }], lastObserver);
    expect(native.getAttribute('src')).to.equal('test.png');
  });

  it('resolves the default loader from the configured base path', async () => {
    setBasePath('/icons');

    const el = await fixture(html`<wje-img src="test.png" alt="Test"></wje-img>`);
    const native = el.context.querySelector('img');

    expect(native.getAttribute('src')).to.equal('/icons/assets/img/image-loader.gif');
  });

  it('sets real src immediately when no-lazy is present', async () => {
    const el = await fixture(
      html`<wje-img no-lazy src="test.png" loader="loader.png" alt="Test"></wje-img>`
    );
    const native = el.context.querySelector('img');

    expect(native).to.exist;
    expect(native.getAttribute('src')).to.equal('test.png');
  });

  it('does not create an IntersectionObserver when no-lazy is present', async () => {
    await fixture(
      html`<wje-img no-lazy src="test.png" loader="loader.png" alt="Test"></wje-img>`
    );

    expect(lastObserver).to.equal(null);
  });

  it('removes no-lazy attribute when noLazy is set to false', async () => {
    const el = await fixture(
      html`<wje-img no-lazy src="test.png" loader="loader.png" alt="Test"></wje-img>`
    );

    expect(el.noLazy).to.equal(true);
    el.noLazy = false;

    expect(el.hasAttribute('no-lazy')).to.equal(false);
    expect(el.noLazy).to.equal(false);
  });
});
