import '../../dist/wje-element.js';
import { aTimeout, expect, fixture, html, oneEvent, waitUntil } from '@open-wc/testing';
import '../../dist/wje-sliding-container.js';

describe('<wje-sliding-container>', () => {
    const originalInnerWidth = window.innerWidth;
    const originalInnerHeight = window.innerHeight;

    function setWindowSize(width, height = originalInnerHeight) {
        Object.defineProperty(window, 'innerWidth', {
            configurable: true,
            value: width,
        });
        Object.defineProperty(window, 'innerHeight', {
            configurable: true,
            value: height,
        });
    }

    function createPointerEvent(type, clientY) {
        return new PointerEvent(type, {
            bubbles: true,
            composed: true,
            pointerId: 1,
            clientX: 200,
            clientY,
        });
    }

    function createTouchEvent(type, clientY, touches = [{ clientY }]) {
        const touchEvent = new Event(type, {
            bubbles: true,
            cancelable: true,
            composed: true,
        });

        Object.defineProperty(touchEvent, 'touches', {
            value: touches,
        });

        Object.defineProperty(touchEvent, 'changedTouches', {
            value: touches,
        });

        return touchEvent;
    }

    function expectStylePixelValue(value, expected) {
        expect(Number.parseFloat(value)).to.be.closeTo(expected, 0.1);
    }

    function getPortalBackdrop() {
        return document.querySelector('[data-wje-sliding-container-backdrop]');
    }

    function expectPortalBackdrop() {
        const backdrop = getPortalBackdrop();
        expect(backdrop).to.exist;

        return backdrop;
    }

    async function waitForRedraw() {
        await aTimeout(50);
    }

    async function createExpandedContainer({
        direction = 'left',
        expandedDirection = 'right',
        expandedWidth = '300px',
        variant = 'in-place',
        animationDuration = '1',
        open = true,
    } = {}) {
        setWindowSize(1200, 800);

        const stage = await fixture(html`
            <div style="display: flex; width: 720px; height: 180px; margin-left: 40px;">
                <div class="content-sentinel" style="flex: 1 1 auto; min-width: 0;"></div>
                <wje-sliding-container
                    style="flex: 0 0 auto;"
                    max-width="200px"
                    direction=${direction}
                    expanded-direction=${expandedDirection}
                    expanded-width=${expandedWidth}
                    variant=${variant}
                    animation-duration=${animationDuration}>
                    <div class="base-content">Base</div>
                    <div class="expanded-content" slot="expanded">Preview</div>
                </wje-sliding-container>
            </div>
        `);
        const el = stage.querySelector('wje-sliding-container');
        const sentinel = stage.querySelector('.content-sentinel');
        if (direction === 'right') {
            el.style.order = '-1';
        }
        await el.updateComplete;
        if (open) await el.open();

        return {
            stage,
            el,
            sentinel,
            expandedContent: el.querySelector('.expanded-content'),
        };
    }

    afterEach(async () => {
        for (const el of document.querySelectorAll('wje-sliding-container')) {
            if (el.isOpen) {
                await el.close();
            }
        }

        document.querySelectorAll('[data-wje-sliding-container-backdrop]').forEach((el) => el.remove());
        setWindowSize(originalInnerWidth, originalInnerHeight);
        window.scrollTo(0, 0);
    });

    it('keeps the default side presentation on mobile without opt-in', async () => {
        setWindowSize(375);

        const el = await fixture(html`
            <wje-sliding-container max-width="240px">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        const backdrop = el.shadowRoot.querySelector('[part="backdrop"]');
        const native = el.shadowRoot.querySelector('[part="sliding-container"]');

        expect(el.classList.contains('direction-bottom')).to.equal(false);
        expect(el.style.position).to.equal('');
        expect(native.style.width).to.equal('0px');
        expect(getComputedStyle(backdrop).display).to.equal('none');
    });

    it('opens and closes the side presentation without changing its configured content width', async () => {
        setWindowSize(1200);

        const el = await fixture(html`
            <wje-sliding-container
                max-width="240px"
                direction="left"
                animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        const spacer = el.shadowRoot.querySelector('.sliding-container-transparent');
        const native = el.shadowRoot.querySelector('[part="sliding-container"]');
        const inner = el.shadowRoot.querySelector('.native-sliding-container-inner');

        expect(el.isOpen).to.equal(false);
        expect(inner.style.width).to.equal('240px');
        expect(native.style.left).to.equal('0px');

        await el.open();

        expect(el.isOpen).to.equal(true);
        expect(el.classList.contains('open')).to.equal(true);
        expect(el.getAttribute('aria-hidden')).to.equal('false');
        expectStylePixelValue(getComputedStyle(spacer).width, 240);
        expectStylePixelValue(getComputedStyle(native).width, 240);
        expect(inner.style.width).to.equal('240px');

        await el.close();

        expect(el.isOpen).to.equal(false);
        expect(el.classList.contains('open')).to.equal(false);
        expect(el.getAttribute('aria-hidden')).to.equal('true');
        expectStylePixelValue(getComputedStyle(spacer).width, 0);
        expectStylePixelValue(getComputedStyle(native).width, 0);
    });

    it('shows the shared viewport backdrop in side presentation and applies backdrop tokens', async () => {
        setWindowSize(1200, 800);

        const el = await fixture(html`
            <wje-sliding-container
                backdrop
                max-width="240px"
                direction="left"
                animation-duration="1"
                style="
                    --wje-sliding-container-backdrop-background: rgba(12, 24, 48, .6);
                    --wje-sliding-container-backdrop-opacity: .42;
                    --wje-sliding-container-backdrop-filter: blur(3px);
                    --wje-sliding-container-backdrop-z-index: 740;
                ">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        expect(el.backdrop).to.equal(true);
        expect(getPortalBackdrop()).to.not.exist;

        await el.open();

        const backdrop = expectPortalBackdrop();
        const bounds = backdrop.getBoundingClientRect();

        expect(backdrop.parentElement).to.equal(document.body);
        expect(Number.parseFloat(backdrop.style.opacity)).to.equal(0.42);
        expect(backdrop.style.pointerEvents).to.equal('auto');
        expect(backdrop.style.zIndex).to.equal('740');
        expect(getComputedStyle(backdrop).backgroundColor).to.equal('rgba(12, 24, 48, 0.6)');
        expect(backdrop.style.backdropFilter).to.equal('blur(3px)');
        expectStylePixelValue(bounds.width, originalInnerWidth);
        expectStylePixelValue(bounds.height, originalInnerHeight);

        await el.close();

        expect(getPortalBackdrop()).to.not.exist;
    });

    it('closes the side presentation when its backdrop is clicked', async () => {
        setWindowSize(1200, 800);

        const el = await fixture(html`
            <wje-sliding-container
                backdrop
                backdrop-dismiss
                max-width="240px"
                direction="left"
                animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;
        await el.open();

        const closed = new Promise((resolve) => {
            el.addEventListener('wje-sliding-container:afterClose', resolve, { once: true });
        });
        expectPortalBackdrop().dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
        await closed;

        expect(el.isOpen).to.equal(false);
        expect(getPortalBackdrop()).to.not.exist;
    });

    it('does not create an implicit backdrop from backdrop-dismiss alone', async () => {
        setWindowSize(1200, 800);

        const el = await fixture(html`
            <wje-sliding-container backdrop-dismiss max-width="240px" animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;
        await el.open();

        expect(el.backdrop).to.equal(false);
        expect(el.isOpen).to.equal(true);
        expect(getPortalBackdrop()).to.not.exist;
    });

    it('keeps the legacy mobile backdrop-dismiss contract without affecting new side drawers', async () => {
        setWindowSize(375, 800);

        const el = await fixture(html`
            <wje-sliding-container
                mobile-presentation="bottom-sheet"
                mobile-break-point="768"
                backdrop-dismiss
                animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        expect(el.isBottomSheet()).to.equal(true);
        expect(el.backdrop).to.equal(true);

        await el.open();
        const backdrop = expectPortalBackdrop();
        const closed = new Promise((resolve) => {
            el.addEventListener('wje-sliding-container:afterClose', resolve, { once: true });
        });

        backdrop.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
        await closed;

        expect(el.isOpen).to.equal(false);
        expect(getPortalBackdrop()).to.not.exist;
    });

    it('applies backdrop changes immediately while the side presentation stays open', async () => {
        setWindowSize(1200, 800);

        const el = await fixture(html`
            <wje-sliding-container max-width="240px" animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;
        await el.open();

        el.backdrop = true;
        await el.updateComplete;
        await waitForRedraw();

        expect(el.isOpen).to.equal(true);
        expectPortalBackdrop();

        el.backdrop = false;
        await el.updateComplete;
        await waitForRedraw();

        expect(el.isOpen).to.equal(true);
        expect(getPortalBackdrop()).to.not.exist;
    });

    it('keeps the panels anchor out of pointer hit testing in every side state', async () => {
        const { el } = await createExpandedContainer({ open: false });
        const panelsAnchor = el.shadowRoot.querySelector('.sliding-container-panels');

        const expectAnchorToIgnorePointerHits = () => {
            expect(getComputedStyle(panelsAnchor).pointerEvents).to.equal('none');
        };

        expectAnchorToIgnorePointerHits();

        await el.open();
        expectAnchorToIgnorePointerHits();

        await el.expand();
        expectAnchorToIgnorePointerHits();

        await el.collapse();
        expectAnchorToIgnorePointerHits();

        await el.close();
        expectAnchorToIgnorePointerHits();
    });

    it('clips internal side geometry while closed without clipping an open expansion', async () => {
        const { el } = await createExpandedContainer({ open: false });
        const wrapper = el.shadowRoot.querySelector('.sliding-container-wrapper');

        expect(getComputedStyle(wrapper).overflow).to.equal('hidden');

        await el.open();
        expect(getComputedStyle(wrapper).overflow).to.equal('visible');

        await el.expand();
        expect(getComputedStyle(wrapper).overflow).to.equal('visible');

        const closing = el.close();
        await aTimeout(0);
        expect(getComputedStyle(wrapper).overflow).to.equal('hidden');

        await closing;
        expect(getComputedStyle(wrapper).overflow).to.equal('hidden');
    });

    it('toggles base interaction and accessibility state across open and close', async () => {
        const { el } = await createExpandedContainer({ animationDuration: '40', open: false });
        const native = el.shadowRoot.querySelector('[part="sliding-container"]');

        expect(native.hasAttribute('inert')).to.equal(true);
        expect(native.getAttribute('aria-hidden')).to.equal('true');

        await el.open();

        expect(native.hasAttribute('inert')).to.equal(false);
        expect(native.getAttribute('aria-hidden')).to.equal('false');

        const closing = el.close();
        await aTimeout(0);

        expect(native.hasAttribute('inert')).to.equal(true);
        expect(native.getAttribute('aria-hidden')).to.equal('true');

        await closing;

        expect(native.hasAttribute('inert')).to.equal(true);
        expect(native.getAttribute('aria-hidden')).to.equal('true');
    });

    it('settles an active side transition before an observed attribute redraw', async () => {
        const el = await fixture(html`
            <wje-sliding-container
                max-width="240px"
                direction="left"
                animation-duration="100">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        const opening = el.open();
        await aTimeout(10);
        el.maxWidth = '280px';
        await waitForRedraw();
        await opening;

        expect(el.isOpen).to.equal(true);
        expect(el.classList.contains('open')).to.equal(true);
        expectStylePixelValue(el.shadowRoot.querySelector('[part="sliding-container"]').style.width, 280);

        await el.close();
        expect(el.isOpen).to.equal(false);
        expect(el.classList.contains('open')).to.equal(false);
    });

    it('anchors side content according to direction', async () => {
        const left = await fixture(html`
            <wje-sliding-container max-width="240px" direction="left">
                <div>Left anchored</div>
            </wje-sliding-container>
        `);
        const right = await fixture(html`
            <wje-sliding-container max-width="240px" direction="right">
                <div>Right anchored</div>
            </wje-sliding-container>
        `);
        await Promise.all([left.updateComplete, right.updateComplete]);

        const leftNative = left.shadowRoot.querySelector('[part="sliding-container"]');
        const rightNative = right.shadowRoot.querySelector('[part="sliding-container"]');

        expect(leftNative.style.left).to.equal('0px');
        expect(leftNative.style.right).to.equal('');
        expect(rightNative.style.right).to.equal('0px');
        expect(rightNative.style.left).to.equal('');
    });

    it('clears fixed side positioning when switching from over to in-place', async () => {
        setWindowSize(1200);

        const root = await fixture(html`
            <div style="position: absolute; top: 24px; width: 600px; height: 360px;">
                <wje-sliding-container
                    max-width="240px"
                    variant="over"
                    direction="left"
                    animation-duration="1">
                    <div>Content</div>
                </wje-sliding-container>
            </div>
        `);
        const el = root.querySelector('wje-sliding-container');
        await el.updateComplete;

        expect(el.style.position).to.equal('fixed');
        expect(el.style.top).to.equal('24px');
        expect(el.style.height).to.equal('360px');

        el.variant = 'in-place';
        await waitForRedraw();

        expect(el.style.position).to.equal('');
        expect(el.style.top).to.equal('');
        expect(el.style.left).to.equal('');
        expect(el.style.right).to.equal('');
        expect(el.style.height).to.equal('');
    });

    it('keeps viewport resize observation active after an attribute redraw', async () => {
        const originalResizeObserver = window.ResizeObserver;
        const observers = [];

        class ResizeObserverStub {
            constructor(callback) {
                this.callback = callback;
                this.disconnected = false;
                observers.push(this);
            }

            observe() {}

            disconnect() {
                this.disconnected = true;
            }
        }

        window.ResizeObserver = ResizeObserverStub;

        try {
            const el = await fixture(html`
                <wje-sliding-container max-width="240px">
                    <div>Content</div>
                </wje-sliding-container>
            `);
            await el.updateComplete;

            expect(observers).to.have.length(1);
            expect(observers[0].disconnected).to.equal(false);

            el.maxWidth = '280px';
            await waitForRedraw();

            expect(observers[0].disconnected).to.equal(false);
        } finally {
            window.ResizeObserver = originalResizeObserver;
        }
    });

    it('unbinds the previous document trigger when the trigger changes', async () => {
        const el = await fixture(html`
            <wje-sliding-container
                max-width="240px"
                trigger="open-old-detail"
                animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        const previousPanel = el.nativeElement;
        el.trigger = 'open-new-detail';
        await waitUntil(() => el.nativeElement !== previousPanel);

        const openRequests = [];
        el.beforeOpen = (event) => { openRequests.push(event.type); };
        document.dispatchEvent(new CustomEvent('open-old-detail'));
        expect(openRequests).to.be.empty;
        expect(el.isOpen).to.equal(false);

        const opened = oneEvent(el, 'wje-sliding-container:open');
        document.dispatchEvent(new CustomEvent('open-new-detail'));
        await opened;
        expect(openRequests).to.deep.equal(['open-new-detail']);
        expect(el.isOpen).to.equal(true);
    });

    it('renders base and expanded content in separate slots and keeps expansion inert while collapsed', async () => {
        const { el } = await createExpandedContainer({ direction: 'right', expandedDirection: 'left', open: false });
        el.removeAttribute('expanded-direction');
        await waitForRedraw();
        const defaultSlot = el.shadowRoot.querySelector('slot:not([name])');
        const expandedSlot = el.shadowRoot.querySelector('slot[name="expanded"]');
        const expandedPanel = el.shadowRoot.querySelector('[part="expanded"]');

        expect(defaultSlot.assignedElements()).to.have.length(1);
        expect(defaultSlot.assignedElements()[0].classList.contains('base-content')).to.equal(true);
        expect(expandedSlot.assignedElements()).to.have.length(1);
        expect(expandedSlot.assignedElements()[0].classList.contains('expanded-content')).to.equal(true);
        expect(el.expandedDirection).to.equal('left');
        expect(el.isExpanded).to.equal(false);
        expect(expandedPanel.hasAttribute('inert')).to.equal(true);
        expect(expandedPanel.getAttribute('aria-hidden')).to.equal('true');
        expect(expandedPanel.style.visibility).to.equal('hidden');
    });

    it('returns false without changing state when expansion is unavailable', async () => {
        const closed = await createExpandedContainer({ open: false });
        expect(await closed.el.expand()).to.equal(false);
        expect(closed.el.isOpen).to.equal(false);
        expect(closed.el.isExpanded).to.equal(false);

        const missingContent = await fixture(html`
            <wje-sliding-container max-width="200px" expanded-width="300px" animation-duration="1">
                <div>Base only</div>
            </wje-sliding-container>
        `);
        await missingContent.updateComplete;
        await missingContent.open();
        expect(missingContent.canExpand()).to.equal(false);
        expect(await missingContent.expand()).to.equal(false);

        missingContent.append(Object.assign(document.createElement('div'), { slot: 'expanded' }));
        missingContent.expandedWidth = 'not-a-width';
        await waitForRedraw();
        expect(missingContent.canExpand()).to.equal(false);
        expect(await missingContent.expand()).to.equal(false);
    });

    it('expands right by swapping the in-place reservation and dispatches lifecycle events', async () => {
        const { el, sentinel } = await createExpandedContainer();
        const spacer = el.shadowRoot.querySelector('.sliding-container-transparent');
        const anchor = el.shadowRoot.querySelector('.sliding-container-panels');
        const base = el.shadowRoot.querySelector('.native-sliding-container-inner');
        const expanded = el.shadowRoot.querySelector('.expanded-sliding-container-inner');
        const events = [];
        const sentinelWidthBefore = sentinel.getBoundingClientRect().width;

        for (const type of [
            'wje-sliding-container:beforeExpand',
            'wje-sliding-container:expand',
            'wje-sliding-container:beforeCollapse',
            'wje-sliding-container:afterCollapse',
        ]) {
            el.addEventListener(type, () => events.push(type));
        }

        expect(el.canExpand()).to.equal(true);
        expect(await el.expand()).to.equal(true);
        expect(el.isExpanded).to.equal(true);
        expect(el.classList.contains('expanded')).to.equal(true);
        expectStylePixelValue(getComputedStyle(spacer).width, 300);
        expectStylePixelValue(anchor.style.left, -200);
        expectStylePixelValue(expanded.getBoundingClientRect().left, base.getBoundingClientRect().right);
        expectStylePixelValue(sentinelWidthBefore - sentinel.getBoundingClientRect().width, 100);

        expect(await el.collapse()).to.equal(true);
        expect(el.isExpanded).to.equal(false);
        expectStylePixelValue(getComputedStyle(spacer).width, 200);
        expect(events).to.deep.equal([
            'wje-sliding-container:beforeExpand',
            'wje-sliding-container:expand',
            'wje-sliding-container:beforeCollapse',
            'wje-sliding-container:afterCollapse',
        ]);
    });

    it('expands left as an overlay while retaining the base in-place reservation', async () => {
        const { el, sentinel } = await createExpandedContainer({ expandedDirection: 'left' });
        const spacer = el.shadowRoot.querySelector('.sliding-container-transparent');
        const base = el.shadowRoot.querySelector('.native-sliding-container-inner');
        const expanded = el.shadowRoot.querySelector('.expanded-sliding-container-inner');
        const sentinelWidthBefore = sentinel.getBoundingClientRect().width;

        expect(await el.expand()).to.equal(true);
        expectStylePixelValue(getComputedStyle(spacer).width, 200);
        expectStylePixelValue(expanded.getBoundingClientRect().right, base.getBoundingClientRect().left);
        expectStylePixelValue(sentinel.getBoundingClientRect().width, sentinelWidthBefore);
    });

    for (const direction of ['left', 'right']) {
        for (const expandedDirection of ['left', 'right']) {
            it(`keeps the in-place geometry correct for ${direction}/${expandedDirection}`, async () => {
                const { stage, el, sentinel } = await createExpandedContainer({
                    direction,
                    expandedDirection,
                });
                const spacer = el.shadowRoot.querySelector('.sliding-container-transparent');
                const anchor = el.shadowRoot.querySelector('.sliding-container-panels');
                const base = el.shadowRoot.querySelector('.native-sliding-container-inner');
                const expanded = el.shadowRoot.querySelector('.expanded-sliding-container-inner');
                const sentinelWidthBefore = sentinel.getBoundingClientRect().width;
                const stageBounds = stage.getBoundingClientRect();
                const swapsFlowPanel = expandedDirection !== direction;

                expect(await el.expand()).to.equal(true);

                const baseBounds = base.getBoundingClientRect();
                const expandedBounds = expanded.getBoundingClientRect();
                const groupLeft = Math.min(baseBounds.left, expandedBounds.left);
                const groupRight = Math.max(baseBounds.right, expandedBounds.right);

                if (expandedDirection === 'left') {
                    expectStylePixelValue(expandedBounds.right, baseBounds.left);
                } else {
                    expectStylePixelValue(expandedBounds.left, baseBounds.right);
                }

                if (direction === 'right') {
                    expectStylePixelValue(groupLeft, stageBounds.left);
                } else {
                    expectStylePixelValue(groupRight, stageBounds.right);
                }

                expectStylePixelValue(getComputedStyle(spacer).width, swapsFlowPanel ? 300 : 200);
                expectStylePixelValue(
                    sentinelWidthBefore - sentinel.getBoundingClientRect().width,
                    swapsFlowPanel ? 100 : 0
                );

                if (swapsFlowPanel) {
                    expectStylePixelValue(anchor.style.left, direction === 'right' ? 300 : -200);
                }
            });
        }
    }

    it('allows the in-place reservation to shrink when expanded-width is smaller', async () => {
        const { el, sentinel } = await createExpandedContainer({ expandedWidth: '120px' });
        const spacer = el.shadowRoot.querySelector('.sliding-container-transparent');
        const sentinelWidthBefore = sentinel.getBoundingClientRect().width;

        expect(await el.expand()).to.equal(true);
        expectStylePixelValue(getComputedStyle(spacer).width, 120);
        expectStylePixelValue(sentinel.getBoundingClientRect().width - sentinelWidthBefore, 80);
    });

    it('keeps page layout unchanged when the over variant expands', async () => {
        const { el, sentinel } = await createExpandedContainer({ variant: 'over' });
        const base = el.shadowRoot.querySelector('.native-sliding-container-inner');
        const expanded = el.shadowRoot.querySelector('.expanded-sliding-container-inner');
        const sentinelBoundsBefore = sentinel.getBoundingClientRect();
        el.canExpand = () => true;

        expect(await el.expand()).to.equal(true);
        const sentinelBoundsAfter = sentinel.getBoundingClientRect();
        expectStylePixelValue(sentinelBoundsAfter.left, sentinelBoundsBefore.left);
        expectStylePixelValue(sentinelBoundsAfter.width, sentinelBoundsBefore.width);
        expectStylePixelValue(expanded.getBoundingClientRect().left, base.getBoundingClientRect().right);
    });

    it('keeps expanded slot DOM mounted and inert after collapse', async () => {
        const { el, expandedContent } = await createExpandedContainer();
        const expandedPanel = el.shadowRoot.querySelector('[part="expanded"]');

        await el.expand();
        await el.collapse();

        expect(el.querySelector('.expanded-content')).to.equal(expandedContent);
        expect(expandedContent.isConnected).to.equal(true);
        expect(expandedPanel.hasAttribute('inert')).to.equal(true);
        expect(expandedPanel.getAttribute('aria-hidden')).to.equal('true');
        expect(expandedPanel.style.visibility).to.equal('hidden');
    });

    it('keeps expanded interaction disabled whenever the expanded panel is inert', async () => {
        const { el } = await createExpandedContainer({ animationDuration: '40', open: false });
        const expandedPanel = el.shadowRoot.querySelector('[part="expanded"]');

        const expectExpandedInteractionToBeDisabled = () => {
            expect(expandedPanel.hasAttribute('inert')).to.equal(true);
            expect(expandedPanel.getAttribute('aria-hidden')).to.equal('true');
            expect(getComputedStyle(expandedPanel).pointerEvents).to.equal('none');
        };

        expectExpandedInteractionToBeDisabled();

        await el.open();
        expectExpandedInteractionToBeDisabled();

        await el.expand();

        expect(expandedPanel.hasAttribute('inert')).to.equal(false);
        expect(expandedPanel.getAttribute('aria-hidden')).to.equal('false');
        expect(getComputedStyle(expandedPanel).pointerEvents).to.equal('auto');

        const collapsing = el.collapse();
        await aTimeout(0);
        expectExpandedInteractionToBeDisabled();

        await collapsing;
        expectExpandedInteractionToBeDisabled();

        await el.close();
        expectExpandedInteractionToBeDisabled();
    });

    it('resets expansion when the base container closes and reopens base-only', async () => {
        const { el } = await createExpandedContainer();
        const spacer = el.shadowRoot.querySelector('.sliding-container-transparent');

        await el.expand();
        await el.close();
        expect(el.isOpen).to.equal(false);
        expect(el.isExpanded).to.equal(false);

        await el.open();
        expect(el.isOpen).to.equal(true);
        expect(el.isExpanded).to.equal(false);
        expectStylePixelValue(getComputedStyle(spacer).width, 200);
    });

    it('rejects expansion while an asynchronous close hook is pending', async () => {
        const { el } = await createExpandedContainer({ animationDuration: '20' });
        let releaseClose;
        el.beforeClose = () => new Promise((resolve) => {
            releaseClose = resolve;
        });

        const closing = el.close();
        await aTimeout(0);

        expect(await el.expand()).to.equal(false);
        expect(el.isExpanded).to.equal(false);

        releaseClose();
        await closing;

        expect(el.isOpen).to.equal(false);
        expect(el.isExpanded).to.equal(false);
        expect(el.shadowRoot.querySelector('[part="expanded"]').hasAttribute('inert')).to.equal(true);
    });

    it('supports a declarative expanded trigger', async () => {
        const { el } = await createExpandedContainer();
        el.expandedTrigger = 'toggle-document-preview';
        await waitForRedraw();

        const expanded = new Promise((resolve) => {
            el.addEventListener('wje-sliding-container:expand', resolve, { once: true });
        });
        document.dispatchEvent(new CustomEvent('toggle-document-preview'));
        await expanded;
        expect(el.isExpanded).to.equal(true);

        const collapsed = new Promise((resolve) => {
            el.addEventListener('wje-sliding-container:afterCollapse', resolve, { once: true });
        });
        document.dispatchEvent(new CustomEvent('toggle-document-preview'));
        await collapsed;
        expect(el.isExpanded).to.equal(false);
    });

    it('resolves percentage expanded-width against the base panel width', async () => {
        const { el } = await createExpandedContainer({ expandedWidth: 'calc(50% + 20px)' });
        const expanded = el.shadowRoot.querySelector('.expanded-sliding-container-inner');

        expect(await el.expand()).to.equal(true);
        expectStylePixelValue(expanded.getBoundingClientRect().width, 120);
    });

    it('checks exact viewport fit without flipping the requested expanded direction', async () => {
        const { el } = await createExpandedContainer();
        el.variant = 'over';
        el.expandedDirection = 'left';
        await waitForRedraw();
        el.getBaseWidthInPixels = () => 200;
        el.resolveExpandedWidth = () => 300;
        el.getViewportFrame = () => ({ left: 0, right: 800, top: 0, bottom: 800, width: 800, height: 800 });
        el.nativeInner.getBoundingClientRect = () => ({ left: 300, right: 500, width: 200 });

        expect(el.canExpand()).to.equal(true);
        el.resolveExpandedWidth = () => 301;
        expect(el.canExpand()).to.equal(false);
        expect(el.expandedDirection).to.equal('left');

        el.expandedDirection = 'right';
        await waitForRedraw();
        el.resolveExpandedWidth = () => 300;
        el.nativeInner.getBoundingClientRect = () => ({ left: 300, right: 500, width: 200 });
        expect(el.canExpand()).to.equal(true);
        el.resolveExpandedWidth = () => 301;
        expect(el.canExpand()).to.equal(false);
        expect(el.expandedDirection).to.equal('right');
    });

    it('auto-collapses when the expanded group no longer fits the viewport', async () => {
        const { el, expandedContent } = await createExpandedContainer();
        expect(await el.expand()).to.equal(true);

        const baseBounds = el.nativeInner.getBoundingClientRect();
        el.getViewportFrame = () => ({
            left: baseBounds.right - 10,
            right: baseBounds.right,
            top: 0,
            bottom: 800,
            width: 10,
            height: 800,
        });
        const collapsed = oneEvent(el, 'wje-sliding-container:afterCollapse');
        el.handleExpandedViewportChange();
        await collapsed;

        expect(el.isOpen).to.equal(true);
        expect(el.nativeElement.hasAttribute('inert')).to.equal(false);
        expect(el.isExpanded).to.equal(false);
        expect(el.expandedElement.hasAttribute('inert')).to.equal(true);
        expect(el.expandedElement.getAttribute('aria-hidden')).to.equal('true');
        expect(el.expandedElement.getBoundingClientRect().width).to.equal(0);
        expect(el.querySelector('[slot="expanded"]')).to.equal(expandedContent);
    });

    it('moves left expanded content into the base panel while collapsing', async () => {
        const { el } = await createExpandedContainer({
            expandedDirection: 'left',
            animationDuration: '120',
        });
        await el.expand();

        const expanded = el.shadowRoot.querySelector('[part="expanded"]');
        const expandedInner = el.shadowRoot.querySelector('.expanded-sliding-container-inner');
        const openExpandedBounds = expanded.getBoundingClientRect();
        const openInnerBounds = expandedInner.getBoundingClientRect();

        const collapsing = el.collapse();
        await aTimeout(0);

        const animations = el._expandedTransition.animations;
        animations.forEach((animation) => {
            animation.pause();
            animation.currentTime = 60;
        });
        await aTimeout(0);

        const movingExpandedBounds = expanded.getBoundingClientRect();
        const movingInnerBounds = expandedInner.getBoundingClientRect();
        expect(movingExpandedBounds.width).to.be.above(0);
        expect(movingExpandedBounds.width).to.be.below(openExpandedBounds.width);
        expect(movingExpandedBounds.left).to.be.above(openExpandedBounds.left);
        expect(movingExpandedBounds.right).to.be.closeTo(openExpandedBounds.right, 1);
        expect(movingInnerBounds.left).to.be.above(openInnerBounds.left);
        expect(movingInnerBounds.right).to.be.above(openInnerBounds.right);
        expect(movingInnerBounds.left).to.be.closeTo(movingExpandedBounds.left, 1);

        animations.forEach((animation) => animation.play());
        expect(await collapsing).to.equal(true);
    });

    it('moves left expanded content out of the base panel while expanding', async () => {
        const { el, expandedContent } = await createExpandedContainer({
            expandedDirection: 'left',
            animationDuration: '120',
        });

        const expanded = el.shadowRoot.querySelector('[part="expanded"]');
        const expandedInner = el.shadowRoot.querySelector('.expanded-sliding-container-inner');
        expanded.style.boxSizing = 'border-box';
        expanded.style.borderRight = '1px solid transparent';
        const expanding = el.expand();
        await aTimeout(0);

        const animations = el._expandedTransition.animations;
        animations.forEach((animation) => {
            animation.pause();
            animation.currentTime = 60;
        });
        await aTimeout(0);

        const movingExpandedBounds = expanded.getBoundingClientRect();
        const movingInnerBounds = expandedInner.getBoundingClientRect();
        const movingContentBounds = expandedContent.getBoundingClientRect();
        animations.forEach((animation) => animation.play());
        expect(await expanding).to.equal(true);

        const openExpandedBounds = expanded.getBoundingClientRect();
        const openInnerBounds = expandedInner.getBoundingClientRect();
        const openContentBounds = expandedContent.getBoundingClientRect();
        expect(movingExpandedBounds.width).to.be.above(0);
        expect(movingExpandedBounds.width).to.be.below(openExpandedBounds.width);
        expect(movingExpandedBounds.left).to.be.above(openExpandedBounds.left);
        expect(movingExpandedBounds.right).to.be.closeTo(openExpandedBounds.right, 1);
        expect(movingInnerBounds.left).to.be.above(openInnerBounds.left);
        expect(movingInnerBounds.right).to.be.above(openInnerBounds.right);
        expect(movingInnerBounds.left).to.be.closeTo(movingExpandedBounds.left, 1);
        expect(movingContentBounds.left).to.be.above(openContentBounds.left);
        expect(movingContentBounds.right).to.be.above(openContentBounds.right);
        expect(movingContentBounds.left).to.be.closeTo(movingExpandedBounds.left, 1);
    });

    it('aborts an in-flight right expansion when its settled group no longer fits the viewport', async () => {
        const { el, stage } = await createExpandedContainer({ animationDuration: '120' });
        const finalRight = stage.getBoundingClientRect().right;
        const expanding = el.expand();
        await aTimeout(30);

        const movingBaseRight = el.nativeInner.getBoundingClientRect().right;
        expect(movingBaseRight).to.be.below(finalRight);
        const viewportRight = (movingBaseRight + finalRight) / 2;
        el.getViewportFrame = () => ({
            left: -1000,
            right: viewportRight,
            top: 0,
            bottom: 800,
            width: viewportRight + 1000,
            height: 800,
        });

        // The mid-animation projection still fits; the settled union does not.
        expect(el.canExpand()).to.equal(true);
        el.handleExpandedViewportChange();

        expect(await expanding).to.equal(false);
        expect(el.isOpen).to.equal(true);
        expect(el.isExpanded).to.equal(false);
        expect(el.shadowRoot.querySelector('[part="expanded"]').hasAttribute('inert')).to.equal(true);
    });

    it('lets collapse win over an in-flight expand transition', async () => {
        const { el } = await createExpandedContainer({ animationDuration: '80' });

        const expanding = el.expand();
        await aTimeout(10);
        const collapsing = el.collapse();
        const [expandedResult, collapsedResult] = await Promise.all([expanding, collapsing]);

        expect(expandedResult).to.equal(false);
        expect(collapsedResult).to.equal(true);
        expect(el.isExpanded).to.equal(false);
        expect(el.shadowRoot.querySelector('[part="expanded"]').hasAttribute('inert')).to.equal(true);
    });

    it('resets an in-flight expansion immediately without removing preview content', async () => {
        const { el, expandedContent } = await createExpandedContainer({ animationDuration: '80' });
        const expanding = el.expand();
        await aTimeout(10);

        el.resetExpanded();

        expect(el.isExpanded).to.equal(false);
        expect(el.classList.contains('expanded')).to.equal(false);
        expect(el.shadowRoot.querySelector('[part="expanded"]').hasAttribute('inert')).to.equal(true);
        expect(expandedContent.isConnected).to.equal(true);
        expect(await expanding).to.equal(false);
    });

    it('uses bottom sheet layout when mobile presentation is active', async () => {
        setWindowSize(375, 800);

        const el = await fixture(html`
            <wje-sliding-container
                max-width="440px"
                max-height="80vh"
                mobile-presentation="bottom-sheet"
                mobile-break-point="768">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        const native = el.shadowRoot.querySelector('[part="sliding-container"]');
        const inner = el.shadowRoot.querySelector('.native-sliding-container-inner');

        expect(el.classList.contains('direction-bottom')).to.equal(true);
        expect(el.isBottomSheet()).to.equal(true);
        expect(el.presentationScope).to.equal('viewport');
        expect(el.style.position).to.equal('fixed');
        expect(el.style.width).to.equal('375px');
        expect(el.style.height).to.equal('800px');
        expect(native.style.width).to.equal('375px');
        expect(native.style.maxHeight).to.equal('640px');
        expect(native.style.transform).to.equal('translateY(100%)');
        expect(inner.style.width).to.equal('100%');
        expect(inner.style.maxHeight).to.equal('640px');
    });

    it('uses bottom presentation as a first-class direction on desktop', async () => {
        setWindowSize(1200, 800);

        const container = await fixture(html`
            <div style="position: relative; width: 640px; height: 520px;">
                <wje-sliding-container
                    direction="bottom"
                    max-height="80vh"
                    sheet-height="50vh"
                    sheet-resizable
                    animation-duration="1">
                    <div>Content</div>
                    <div slot="expanded">Preview</div>
                </wje-sliding-container>
            </div>
        `);
        const el = container.querySelector('wje-sliding-container');
        await el.updateComplete;

        const native = el.shadowRoot.querySelector('[part="sliding-container"]');
        const handle = el.shadowRoot.querySelector('[part="sheet-handle-area"]');
        const containerBounds = container.getBoundingClientRect();

        expect(el.direction).to.equal('bottom');
        expect(el.presentationDirection).to.equal('bottom');
        expect(el.isBottomSheet()).to.equal(true);
        expect(el.presentationVariant).to.equal('over');
        expect(el.presentationScope).to.equal('container');
        expect(el.classList.contains('direction-bottom')).to.equal(true);
        expect(el.style.left).to.equal(containerBounds.left + 'px');
        expect(el.style.top).to.equal(containerBounds.top + 'px');
        expect(el.style.width).to.equal(containerBounds.width + 'px');
        expect(el.style.height).to.equal(containerBounds.height + 'px');
        expect(native.style.width).to.equal(containerBounds.width + 'px');
        expect(native.style.maxHeight).to.equal(containerBounds.height + 'px');
        expect(native.style.height).to.equal('400px');
        expect(handle).to.exist;

        await el.open();

        expect(el.isOpen).to.equal(true);
        expect(native.style.transform).to.equal('translateY(0px)');
        expect(el.canExpand()).to.equal(false);
        expect(await el.expand()).to.equal(false);
    });

    it('clips a container-scoped bottom drawer after it closes', async () => {
        setWindowSize(1200, 800);

        const container = await fixture(html`
            <div style="position: relative; width: 640px; height: 320px;">
                <wje-sliding-container
                    direction="bottom"
                    sheet-height="180px"
                    animation-duration="1">
                    <div>Content</div>
                </wje-sliding-container>
            </div>
        `);
        const el = container.querySelector('wje-sliding-container');
        await el.updateComplete;

        const wrapper = el.shadowRoot.querySelector('.sliding-container-wrapper');
        const native = el.shadowRoot.querySelector('[part="sliding-container"]');
        const containerBounds = container.getBoundingClientRect();
        const expectBottomFrameToClip = () => {
            expect(getComputedStyle(el).overflow).to.equal('hidden');
            expect(getComputedStyle(wrapper).overflow).to.equal('hidden');
            expect(getComputedStyle(native).position).to.equal('absolute');
            expectStylePixelValue(wrapper.style.height, containerBounds.height);
            expectStylePixelValue(native.style.left, 0);
            expectStylePixelValue(native.style.bottom, 0);
        };

        expectBottomFrameToClip();
        await el.open();
        expectBottomFrameToClip();
        await el.close();
        expectBottomFrameToClip();
        expect(native.style.transform).to.equal('translateY(100%)');
    });

    it('allows a direct bottom drawer to explicitly use the viewport scope', async () => {
        setWindowSize(1200, 800);

        const el = await fixture(html`
            <wje-sliding-container
                direction="bottom"
                scope="viewport"
                max-height="80vh"
                animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        const native = el.shadowRoot.querySelector('[part="sliding-container"]');

        expect(el.presentationScope).to.equal('viewport');
        expect(el.style.left).to.equal('0px');
        expect(el.style.top).to.equal('0px');
        expect(el.style.width).to.equal('1200px');
        expect(el.style.height).to.equal('800px');
        expect(native.style.width).to.equal('1200px');
        expect(native.style.maxHeight).to.equal('640px');
    });

    it('dismisses a desktop bottom drawer through the shared backdrop', async () => {
        setWindowSize(1200, 800);

        const el = await fixture(html`
            <wje-sliding-container
                direction="bottom"
                backdrop
                backdrop-dismiss
                animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;
        await el.open();

        const closed = new Promise((resolve) => {
            el.addEventListener('wje-sliding-container:afterClose', resolve, { once: true });
        });
        expectPortalBackdrop().dispatchEvent(new MouseEvent('click', {
            bubbles: true,
            composed: true,
        }));
        await closed;

        expect(el.isOpen).to.equal(false);
        expect(getPortalBackdrop()).to.not.exist;
    });

    it('switches between bottom and side directions without changing open state', async () => {
        setWindowSize(1200, 800);

        const el = await fixture(html`
            <wje-sliding-container
                direction="bottom"
                max-width="240px"
                animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;
        await el.open();

        el.direction = 'left';
        await el.updateComplete;
        await waitForRedraw();

        expect(el.isOpen).to.equal(true);
        expect(el.presentationDirection).to.equal('left');
        expect(el.classList.contains('direction-bottom')).to.equal(false);
        expect(el.shadowRoot.querySelector('[part="sliding-container"]').style.width).to.equal('240px');

        el.direction = 'bottom';
        await el.updateComplete;
        await waitForRedraw();

        expect(el.isOpen).to.equal(true);
        expect(el.presentationDirection).to.equal('bottom');
        expect(el.classList.contains('direction-bottom')).to.equal(true);
        expect(el.shadowRoot.querySelector('[part="sliding-container"]').style.transform).to.equal('translateY(0px)');
    });

    it('does not offer expansion in bottom-sheet presentation', async () => {
        setWindowSize(375, 800);

        const el = await fixture(html`
            <wje-sliding-container
                max-width="440px"
                expanded-width="300px"
                mobile-presentation="bottom-sheet"
                mobile-break-point="768"
                animation-duration="1">
                <div>Base</div>
                <div slot="expanded">Preview</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;
        await el.open();

        const expandedPanel = el.shadowRoot.querySelector('[part="expanded"]');
        const expandedContent = el.querySelector('[slot="expanded"]');

        expect(el.classList.contains('direction-bottom')).to.equal(true);
        expect(el.canExpand()).to.equal(false);
        expect(await el.expand()).to.equal(false);
        expect(el.isExpanded).to.equal(false);
        expect(getComputedStyle(expandedPanel).display).to.equal('none');
        expect(expandedContent.getBoundingClientRect().width).to.equal(0);
        expect(getPortalBackdrop()).to.not.exist;
    });

    it('scopes the mobile bottom sheet panel to a configured boundary while backdrop covers the viewport', async () => {
        setWindowSize(390, 800);

        const originalBodyPosition = document.body.style.position;

        const root = await fixture(html`
            <div style="position: relative; width: 390px; height: 800px;">
                <header style="position: absolute; top: 0; left: 0; width: 390px; height: 64px;"></header>
                <wje-main style="display: block; position: absolute; top: 64px; left: 12px; width: 360px; height: 620px;">
                    <wje-sliding-container
                        mobile-presentation="bottom-sheet"
                        backdrop
                        sheet-scope="container"
                        sheet-boundary="wje-main"
                        sheet-height="55vh"
                        sheet-max-height="92vh"
                        animation-duration="1">
                        <div>Content</div>
                    </wje-sliding-container>
                </wje-main>
            </div>
        `);

        const main = root.querySelector('wje-main');
        const el = root.querySelector('wje-sliding-container');
        await el.updateComplete;

        const native = el.shadowRoot.querySelector('[part="sliding-container"]');
        const mainRect = main.getBoundingClientRect();

        await el.open();

        const backdrop = expectPortalBackdrop();

        expect(backdrop.parentElement).to.equal(document.body);
        expectStylePixelValue(el.style.top, mainRect.top);
        expectStylePixelValue(el.style.left, mainRect.left);
        expectStylePixelValue(el.style.width, mainRect.width);
        expectStylePixelValue(el.style.height, mainRect.height);
        const backdropRect = backdrop.getBoundingClientRect();
        expectStylePixelValue(backdropRect.top, 0);
        expectStylePixelValue(backdropRect.left, 0);
        expectStylePixelValue(backdropRect.width, originalInnerWidth);
        expectStylePixelValue(backdropRect.height, originalInnerHeight);
        expectStylePixelValue(native.style.left, 0);
        expectStylePixelValue(native.style.width, mainRect.width);
        expectStylePixelValue(native.style.bottom, 0);
        expect(native.style.maxHeight).to.equal('620px');
        expect(document.body.style.position).to.equal(originalBodyPosition);
    });

    it('keeps side layout above the mobile breakpoint', async () => {
        setWindowSize(1024);

        const el = await fixture(html`
            <wje-sliding-container
                max-width="440px"
                mobile-presentation="bottom-sheet"
                mobile-break-point="768"
                sheet-resizable
                sheet-height="55vh">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        const inner = el.shadowRoot.querySelector('.native-sliding-container-inner');

        expect(el.classList.contains('direction-bottom')).to.equal(false);
        expect(el.isBottomSheet()).to.equal(false);
        expect(el.style.position).to.equal('');
        expect(el.shadowRoot.querySelector('[part="sheet-handle-area"]')).to.exist;
        expect(getComputedStyle(el.shadowRoot.querySelector('[part="sheet-handle-area"]')).display).to.equal('none');
        expect(el.shadowRoot.querySelector('[part="sliding-container"]').style.height).to.equal('');
        expect(inner.style.width).to.equal('440px');
    });

    it('closes the bottom sheet when backdrop dismiss is enabled', async () => {
        setWindowSize(375);

        const el = await fixture(html`
            <wje-sliding-container
                mobile-presentation="bottom-sheet"
                backdrop
                backdrop-dismiss
                animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        const native = el.shadowRoot.querySelector('[part="sliding-container"]');

        await el.open();
        const backdrop = expectPortalBackdrop();

        expect(el.isOpen).to.equal(true);
        expect(el.classList.contains('open')).to.equal(true);
        expect(el.getAttribute('aria-hidden')).to.equal('false');
        expect(native.style.transform).to.match(/^translateY\(0(px)?\)$/);

        const closed = new Promise((resolve) => {
            el.addEventListener('wje-sliding-container:afterClose', resolve, { once: true });
        });
        backdrop.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
        await closed;

        expect(el.isOpen).to.equal(false);
        expect(el.classList.contains('open')).to.equal(false);
        expect(el.getAttribute('aria-hidden')).to.equal('true');
        expect(native.style.transform).to.equal('translateY(100%)');
        expect(getPortalBackdrop()).to.not.exist;
    });

    it('uses the configured opening height for a resizable bottom sheet', async () => {
        setWindowSize(390, 800);

        const el = await fixture(html`
            <wje-sliding-container
                mobile-presentation="bottom-sheet"
                backdrop
                sheet-resizable
                sheet-height="55vh"
                sheet-min-height="35vh"
                sheet-max-height="92vh"
                animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        const native = el.shadowRoot.querySelector('[part="sliding-container"]');
        const handleArea = el.shadowRoot.querySelector('[part="sheet-handle-area"]');

        await el.open();

        expect(getComputedStyle(handleArea).display).to.equal('flex');
        expect(getComputedStyle(handleArea).cursor).to.equal('grab');
        expect(native.style.height).to.equal('440px');
        expect(native.style.maxHeight).to.equal('736px');
    });

    it('does not close when the resize handle is clicked', async () => {
        setWindowSize(390, 800);

        const el = await fixture(html`
            <wje-sliding-container
                mobile-presentation="bottom-sheet"
                backdrop
                sheet-resizable
                sheet-height="55vh"
                backdrop-dismiss
                animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        await el.open();

        const native = el.shadowRoot.querySelector('[part="sliding-container"]');
        const handleArea = el.shadowRoot.querySelector('[part="sheet-handle-area"]');
        const backdrop = expectPortalBackdrop();

        handleArea.dispatchEvent(createPointerEvent('pointerdown', 520));
        window.dispatchEvent(createPointerEvent('pointerup', 520));
        handleArea.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
        await aTimeout(10);

        expect(el.isOpen).to.equal(true);
        expect(el.classList.contains('open')).to.equal(true);
        expect(native.style.transform).to.match(/^translateY\(0(px)?\)$/);
        expect(backdrop.style.opacity).to.equal('1');
    });

    it('does not close from a backdrop event whose coordinates are inside the sheet', async () => {
        setWindowSize(390, 800);

        const el = await fixture(html`
            <wje-sliding-container
                mobile-presentation="bottom-sheet"
                backdrop
                sheet-resizable
                sheet-height="55vh"
                backdrop-dismiss
                animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        await el.open();

        const native = el.shadowRoot.querySelector('[part="sliding-container"]');
        const backdrop = expectPortalBackdrop();
        const rect = native.getBoundingClientRect();
        const clientY = rect.top + 12;

        backdrop.dispatchEvent(new PointerEvent('pointerdown', {
            bubbles: true,
            composed: true,
            pointerId: 1,
            clientX: 200,
            clientY,
        }));
        backdrop.dispatchEvent(new PointerEvent('pointerup', {
            bubbles: true,
            composed: true,
            pointerId: 1,
            clientX: 200,
            clientY,
        }));
        backdrop.dispatchEvent(new MouseEvent('click', {
            bubbles: true,
            composed: true,
            clientX: 200,
            clientY,
        }));
        await aTimeout(10);

        expect(el.isOpen).to.equal(true);
        expect(el.classList.contains('open')).to.equal(true);
        expect(native.style.transform).to.match(/^translateY\(0(px)?\)$/);
        expect(backdrop.style.opacity).to.equal('1');
    });

    it('opens a body-level backdrop without changing page overflow or position', async () => {
        setWindowSize(390, 800);

        const originalBodyOverflow = document.body.style.overflow;
        const originalDocumentOverflow = document.documentElement.style.overflow;
        const originalBodyPosition = document.body.style.position;
        const originalBodyTop = document.body.style.top;
        const originalBodyLeft = document.body.style.left;

        const el = await fixture(html`
            <div>
                <div style="height: 1200px;"></div>
                <wje-sliding-container
                    mobile-presentation="bottom-sheet"
                    backdrop
                    sheet-height="55vh"
                    animation-duration="1">
                    <div>Content</div>
                </wje-sliding-container>
            </div>
        `);
        const slidingContainer = el.querySelector('wje-sliding-container');
        await slidingContainer.updateComplete;

        window.scrollTo(0, 256);
        const scrollYBeforeOpen = window.scrollY;

        await slidingContainer.open();

        const backdrop = expectPortalBackdrop();

        expect(backdrop.parentElement).to.equal(document.body);
        expect(getComputedStyle(slidingContainer).zIndex).to.equal('1000');
        expect(getComputedStyle(slidingContainer).pointerEvents).to.equal('none');
        expect(backdrop.style.zIndex).to.equal('999');
        expect(document.elementFromPoint(1, 1)).to.equal(backdrop);
        expect(document.body.style.overflow).to.equal(originalBodyOverflow);
        expect(document.documentElement.style.overflow).to.equal(originalDocumentOverflow);
        expect(document.body.style.position).to.equal(originalBodyPosition);
        expect(document.body.style.top).to.equal(originalBodyTop);
        expect(document.body.style.left).to.equal(originalBodyLeft);
        expect(window.scrollY).to.equal(scrollYBeforeOpen);

        await slidingContainer.close();

        expect(document.body.style.overflow).to.equal(originalBodyOverflow);
        expect(document.documentElement.style.overflow).to.equal(originalDocumentOverflow);
        expect(document.body.style.position).to.equal(originalBodyPosition);
        expect(document.body.style.top).to.equal(originalBodyTop);
        expect(document.body.style.left).to.equal(originalBodyLeft);
        expect(window.scrollY).to.equal(scrollYBeforeOpen);
    });

    it('resizes the mobile bottom sheet between the configured min and max heights', async () => {
        setWindowSize(390, 800);

        const el = await fixture(html`
            <wje-sliding-container
                mobile-presentation="bottom-sheet"
                backdrop
                sheet-resizable
                sheet-height="50vh"
                sheet-min-height="30vh"
                sheet-max-height="90vh"
                animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        await el.open();

        const native = el.shadowRoot.querySelector('[part="sliding-container"]');
        const handleArea = el.shadowRoot.querySelector('[part="sheet-handle-area"]');
        const backdrop = expectPortalBackdrop();

        handleArea.dispatchEvent(createPointerEvent('pointerdown', 700));
        window.dispatchEvent(createPointerEvent('pointermove', 100));

        expect(native.style.height).to.equal('720px');

        window.dispatchEvent(createPointerEvent('pointermove', 1000));

        expect(native.style.height).to.equal('240px');

        window.dispatchEvent(createPointerEvent('pointerup', 1000));

        backdrop.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
        await aTimeout(10);

        expect(el.isOpen).to.equal(true);
        expect(el.classList.contains('open')).to.equal(true);
        expect(native.style.transform).to.match(/^translateY\(0(px)?\)$/);

        await el.close();

        expect(el.isOpen).to.equal(false);
        expect(el.classList.contains('open')).to.equal(false);
        expect(native.style.transform).to.equal('translateY(100%)');
        expect(getPortalBackdrop()).to.not.exist;
    });

    it('keeps a has-opacity bottom sheet visible after resize handling cancels native animations', async () => {
        setWindowSize(390, 800);

        const el = await fixture(html`
            <wje-sliding-container
                mobile-presentation="bottom-sheet"
                backdrop
                sheet-resizable
                sheet-height="50vh"
                sheet-min-height="30vh"
                sheet-max-height="90vh"
                has-opacity
                animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        await el.open();

        const native = el.shadowRoot.querySelector('[part="sliding-container"]');
        const handleArea = el.shadowRoot.querySelector('[part="sheet-handle-area"]');
        const backdrop = expectPortalBackdrop();

        expect(native.style.opacity).to.equal('1');
        expect(backdrop.style.opacity).to.equal('1');

        handleArea.dispatchEvent(createPointerEvent('pointerdown', 700));
        window.dispatchEvent(createPointerEvent('pointermove', 100));
        window.dispatchEvent(createPointerEvent('pointerup', 100));
        await aTimeout(10);

        expect(el.isOpen).to.equal(true);
        expect(el.classList.contains('open')).to.equal(true);
        expect(native.style.opacity).to.equal('1');
        expect(native.style.transform).to.match(/^translateY\(0(px)?\)$/);
        expect(backdrop.style.opacity).to.equal('1');
    });

    it('keeps the mobile bottom sheet open when a handle touch is cancelled', async () => {
        setWindowSize(390, 800);

        const el = await fixture(html`
            <wje-sliding-container
                mobile-presentation="bottom-sheet"
                backdrop
                sheet-resizable
                sheet-height="55vh"
                backdrop-dismiss
                animation-duration="1">
                <div>Content</div>
            </wje-sliding-container>
        `);
        await el.updateComplete;

        await el.open();

        const native = el.shadowRoot.querySelector('[part="sliding-container"]');
        const handleArea = el.shadowRoot.querySelector('[part="sheet-handle-area"]');
        const backdrop = expectPortalBackdrop();

        handleArea.dispatchEvent(createTouchEvent('touchstart', 520));
        window.dispatchEvent(createTouchEvent('touchcancel', 520, []));
        backdrop.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
        await aTimeout(10);

        expect(el.isOpen).to.equal(true);
        expect(el.classList.contains('open')).to.equal(true);
        expect(native.style.transform).to.match(/^translateY\(0(px)?\)$/);
        expect(backdrop.style.opacity).to.equal('1');
    });
});
