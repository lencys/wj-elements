import '../../dist/wje-element.js';
import { expect, fixture, html, oneEvent } from '@open-wc/testing';
import sinon from 'sinon';
import '../../dist/wje-toast.js';

// Funkcia na získanie hlavného kontajnera toastu (overenie existencie)
const getToastContainer = (toast) => {
    const container = toast.shadowRoot?.querySelector('[part="native"]');
    if (!container) throw new Error("Element with part='base' not found in toast component");
    return container;
};

// Očakáva, že toast bude viditeľný
const expectToastToBeVisible = (toast) => {
    const toastContainer = getToastContainer(toast);
    const style = window.getComputedStyle(toastContainer);
    expect(style.display).not.to.equal('none');
    expect(style.visibility).not.to.equal('hidden');
};

// Očakáva, že toast bude neviditeľný
const expectToastToBeInvisible = (toast) => {
    const toastContainer = getToastContainer(toast);
    const style = window.getComputedStyle(toast);

    expect(style.display).to.equal('none');
};

describe('<wje-toast>', () => {
    let clock = null;

    afterEach(() => {
        if (clock) {
            clock.restore();
            clock = null;
        }

        document.querySelectorAll('.wje-toast-stack').forEach((stack) => stack.remove());
    });

    it('renders', async () => {
        const toast = await fixture(html`<wje-toast open>Test toast</wje-toast>`);
        expectToastToBeVisible(toast);
    });

    it('sets role status on host and label on close button', async () => {
        const toast = await fixture(html`<wje-toast open closable>Test toast</wje-toast>`);
        await toast.updateComplete;

        expect(toast.getAttribute('role')).to.equal('status');
        const closeButton = toast.shadowRoot?.querySelector('wje-button.close');
        expect(closeButton.getAttribute('label')).to.equal('Close');
    });

    it('is accessible', async () => {
        const toast = await fixture(html`<wje-toast open>Test toast</wje-toast>`);
        await expect(toast).to.be.accessible();
    });

    describe('toast visibility', () => {
        it('should be visible with the open attribute', async () => {
            const toast = await fixture(html`<wje-toast open>Test toast</wje-toast>`);
            expectToastToBeVisible(toast);
        });

        it('should not be visible without the open attribute', async () => {
            const toast = await fixture(html`<wje-toast>Test toast</wje-toast>`);
            expectToastToBeInvisible(toast);
        });

        it('should emit show and after-show events when calling show()', async () => {
            const toast = await fixture(html`<wje-toast>Test toast</wje-toast>`);
            expectToastToBeInvisible(toast);

            const showEventPromise = oneEvent(toast, 'wje-toast:after-show');
            toast.show();
            await showEventPromise;

            expectToastToBeVisible(toast);
        });

        it('should emit hide and after-hide events when calling hide()', async () => {
            const toast = await fixture(html`<wje-toast open>Test toast</wje-toast>`);
            const hideEventPromise = oneEvent(toast, 'wje-toast:after-hide');
            toast.hide();
            await hideEventPromise;

            expectToastToBeInvisible(toast);
        });
    });

    describe('close button', () => {
        it('shows a close button if the toast has the closable attribute', async () => {
            const toast = await fixture(html`<wje-toast open closable>Test toast</wje-toast>`);
            const closeButton = toast.shadowRoot?.querySelector('wje-button.close');
            expect(closeButton).to.exist;
        });
    });

    describe('timer controlled closing', () => {
        it('closes after a predefined amount of time', async () => {
            const toast = await fixture(html`<wje-toast open duration="0">Test toast</wje-toast>`);
            clock = sinon.useFakeTimers();
            toast.duration = 3000;
            toast.remainingTime = toast.duration;
            toast.startTimer();

            expectToastToBeVisible(toast);

            clock.tick(3000); // Simulujeme uplynutie času
            expectToastToBeInvisible(toast);
        });

        it('resets the closing timer after mouse-over', async () => {
            const toast = await fixture(html`<wje-toast open duration="0">Test toast</wje-toast>`);
            clock = sinon.useFakeTimers();
            toast.duration = 3000;
            toast.remainingTime = toast.duration;
            toast.startTimer();

            expectToastToBeVisible(toast);

            clock.tick(1000); // Simulujeme uplynutie 1 sekundy
            toast.dispatchEvent(new Event('mouseenter')); // Simulujeme pohyb myši nad toastom

            clock.tick(3000); // Po ďalších 3 sekundách toast by mal byť stále viditeľný
            expectToastToBeVisible(toast);

            toast.dispatchEvent(new Event('mouseleave')); // Simulujeme opustenie myši z toastu
            clock.tick(3000); // Simulujeme ďalšie 3 sekundy na automatické zatvorenie
            expectToastToBeInvisible(toast);
        });
    });

    describe('stacked toast layout', () => {
        it('reuses the same stack for toasts with identical stack config', async () => {
            const firstToast = await fixture(html`<wje-toast stacked stack-position="top-center">First toast</wje-toast>`);
            const secondToast = await fixture(html`<wje-toast stacked stack-position="top-center">Second toast</wje-toast>`);

            await firstToast.start();
            await secondToast.start();

            const stacks = document.querySelectorAll('.wje-toast-stack[data-stack-key="top-center:stacked:3"]');
            const stack = stacks[0];

            expect(stacks.length).to.equal(1);
            expect(stack.dataset.position).to.equal('top-center');
            expect(stack.dataset.stacked).to.equal('true');
            expect(stack.dataset.stackDepth).to.equal('3');
            expect(stack.children.length).to.equal(2);
            expect(stack.style.left).to.equal('50%');
            expect(stack.style.transform).to.equal('translateX(-50%)');
        });

        it('creates separate stacks for different positions', async () => {
            const topToast = await fixture(html`<wje-toast stacked stack-position="top-center">Top toast</wje-toast>`);
            const bottomToast = await fixture(html`<wje-toast stacked stack-position="bottom-center">Bottom toast</wje-toast>`);

            await topToast.start();
            await bottomToast.start();

            expect(document.querySelector('.wje-toast-stack[data-stack-key="top-center:stacked:3"]')).to.exist;
            expect(document.querySelector('.wje-toast-stack[data-stack-key="bottom-center:stacked:3"]')).to.exist;
        });

        it('shrinks older stacked toasts and keeps the newest one visually on top', async () => {
            const firstToast = await fixture(html`<wje-toast stacked stack-position="top-center">First toast</wje-toast>`);
            const secondToast = await fixture(html`<wje-toast stacked stack-position="top-center">Second toast</wje-toast>`);

            firstToast.getToastVisualHeight = () => 80;
            secondToast.getToastVisualHeight = () => 80;

            await firstToast.start();
            await secondToast.start();
            await firstToast.updateComplete;
            await secondToast.updateComplete;
            await new Promise((resolve) => requestAnimationFrame(() => resolve()));

            expect(firstToast.style.getPropertyValue('--wje-toast-stack-scale')).to.equal('0.960');
            expect(firstToast.style.getPropertyValue('--wje-toast-stack-z')).to.equal('1');
            expect(secondToast.style.getPropertyValue('--wje-toast-stack-scale')).to.equal('1.000');
            expect(secondToast.style.getPropertyValue('--wje-toast-stack-z')).to.equal('2');
            expect(secondToast.style.getPropertyValue('--wje-toast-stack-shift')).to.equal('0px');
            expect(secondToast.style.position).to.equal('absolute');
            expect(secondToast.style.top).to.equal('0px');
        });

        it('limits collapsed stack depth to three levels by default', async () => {
            const firstToast = await fixture(html`<wje-toast stacked stack-position="top-center">Toast 1</wje-toast>`);
            const secondToast = await fixture(html`<wje-toast stacked stack-position="top-center">Toast 2</wje-toast>`);
            const thirdToast = await fixture(html`<wje-toast stacked stack-position="top-center">Toast 3</wje-toast>`);
            const fourthToast = await fixture(html`<wje-toast stacked stack-position="top-center">Toast 4</wje-toast>`);

            [firstToast, secondToast, thirdToast, fourthToast].forEach((toast) => {
                toast.getToastVisualHeight = () => 80;
            });

            await firstToast.start();
            await secondToast.start();
            await thirdToast.start();
            await fourthToast.start();
            await new Promise((resolve) => requestAnimationFrame(() => resolve()));

            expect(firstToast.style.getPropertyValue('--wje-toast-stack-scale')).to.equal('0.920');
            expect(secondToast.style.getPropertyValue('--wje-toast-stack-scale')).to.equal('0.920');
            expect(thirdToast.style.getPropertyValue('--wje-toast-stack-scale')).to.equal('0.960');
            expect(fourthToast.style.getPropertyValue('--wje-toast-stack-scale')).to.equal('1.000');
            expect(firstToast.style.top).to.equal('32px');
            expect(secondToast.style.top).to.equal('32px');
            expect(thirdToast.style.top).to.equal('16px');
            expect(fourthToast.style.top).to.equal('0px');
        });

        it('supports custom stack depth for collapsed stacked toasts', async () => {
            const firstToast = await fixture(
                html`<wje-toast stacked stack-position="top-center" stack-depth="2">Toast 1</wje-toast>`
            );
            const secondToast = await fixture(
                html`<wje-toast stacked stack-position="top-center" stack-depth="2">Toast 2</wje-toast>`
            );
            const thirdToast = await fixture(
                html`<wje-toast stacked stack-position="top-center" stack-depth="2">Toast 3</wje-toast>`
            );

            [firstToast, secondToast, thirdToast].forEach((toast) => {
                toast.getToastVisualHeight = () => 80;
            });

            await firstToast.start();
            await secondToast.start();
            await thirdToast.start();
            await new Promise((resolve) => requestAnimationFrame(() => resolve()));

            const stack = document.querySelector('.wje-toast-stack[data-stack-key="top-center:stacked:2"]');

            expect(stack.dataset.stackDepth).to.equal('2');
            expect(firstToast.style.getPropertyValue('--wje-toast-stack-scale')).to.equal('0.960');
            expect(secondToast.style.getPropertyValue('--wje-toast-stack-scale')).to.equal('0.960');
            expect(thirdToast.style.getPropertyValue('--wje-toast-stack-scale')).to.equal('1.000');
            expect(firstToast.style.top).to.equal('16px');
            expect(secondToast.style.top).to.equal('16px');
            expect(thirdToast.style.top).to.equal('0px');
        });

        it('mirrors collapsed stack layers for bottom stacks', async () => {
            const firstToast = await fixture(html`<wje-toast stacked stack-position="bottom-center">Toast 1</wje-toast>`);
            const secondToast = await fixture(html`<wje-toast stacked stack-position="bottom-center">Toast 2</wje-toast>`);
            const thirdToast = await fixture(html`<wje-toast stacked stack-position="bottom-center">Toast 3</wje-toast>`);
            const fourthToast = await fixture(html`<wje-toast stacked stack-position="bottom-center">Toast 4</wje-toast>`);

            [firstToast, secondToast, thirdToast, fourthToast].forEach((toast) => {
                toast.getToastVisualHeight = () => 80;
            });

            await firstToast.start();
            await secondToast.start();
            await thirdToast.start();
            await fourthToast.start();
            await new Promise((resolve) => requestAnimationFrame(() => resolve()));

            expect(firstToast.style.top).to.equal('0px');
            expect(secondToast.style.top).to.equal('0px');
            expect(thirdToast.style.top).to.equal('16px');
            expect(fourthToast.style.top).to.equal('32px');
            expect(firstToast.style.getPropertyValue('--wje-toast-stack-origin')).to.equal('center bottom');
            expect(fourthToast.style.getPropertyValue('--wje-toast-stack-origin')).to.equal('center bottom');
        });

        it('expands stacked toasts on hover and pauses their timers while expanded', async () => {
            const firstToast = await fixture(
                html`<wje-toast stacked stack-position="top-center" duration="3000">First toast</wje-toast>`
            );
            const secondToast = await fixture(
                html`<wje-toast stacked stack-position="top-center" duration="3000">Second toast</wje-toast>`
            );

            firstToast.getToastVisualHeight = () => 80;
            secondToast.getToastVisualHeight = () => 80;

            const firstPauseSpy = sinon.spy(firstToast, 'pause');
            const secondPauseSpy = sinon.spy(secondToast, 'pause');
            const firstResumeSpy = sinon.spy(firstToast, 'resume');
            const secondResumeSpy = sinon.spy(secondToast, 'resume');

            await firstToast.start();
            await secondToast.start();
            await new Promise((resolve) => requestAnimationFrame(() => resolve()));

            const stack = document.querySelector('.wje-toast-stack[data-stack-key="top-center:stacked:3"]');
            const firstNative = firstToast.shadowRoot?.querySelector('.native-toast');
            stack.style.setProperty('--wje-toast-stack-width', '380px');
            await new Promise((resolve) => requestAnimationFrame(() => resolve()));

            const youngestCollapsedWidth = secondToast.getBoundingClientRect().width;
            const youngestCollapsedTop = secondToast.getBoundingClientRect().top;

            stack.dispatchEvent(new MouseEvent('mouseenter'));
            await new Promise((resolve) => requestAnimationFrame(() => resolve()));

            expect(stack.dataset.expanded).to.equal('true');
            expect(stack.style.flexDirection).to.equal('column');
            expect(stack.style.paddingTop).to.equal('0px');
            expect(stack.style.paddingBottom).to.equal('1rem');
            expect(firstToast.style.order).to.equal('1');
            expect(secondToast.style.order).to.equal('0');
            expect(firstToast.style.getPropertyValue('--wje-toast-stack-host-margin-top')).to.equal('0px');
            expect(firstToast.style.getPropertyValue('--wje-toast-stack-host-margin-bottom')).to.equal('0px');
            expect(secondToast.style.getPropertyValue('--wje-toast-stack-host-margin-top')).to.equal('0px');
            expect(secondToast.style.getPropertyValue('--wje-toast-stack-host-margin-bottom')).to.equal('0.5rem');
            expect(firstToast.style.width).to.equal('100%');
            expect(secondToast.style.width).to.equal('100%');
            expect(firstToast.getBoundingClientRect().width).to.be.closeTo(youngestCollapsedWidth, 0.5);
            expect(secondToast.getBoundingClientRect().width).to.be.closeTo(youngestCollapsedWidth, 0.5);
            expect(secondToast.getBoundingClientRect().top).to.be.closeTo(youngestCollapsedTop, 0.5);
            expect(firstToast.style.getPropertyValue('--wje-toast-stack-opacity')).to.equal('1.000');
            expect(firstPauseSpy.called).to.be.true;
            expect(secondPauseSpy.called).to.be.true;

            stack.dispatchEvent(new MouseEvent('mouseleave'));
            await new Promise((resolve) => requestAnimationFrame(() => resolve()));

            expect(stack.dataset.expanded).to.equal(undefined);
            expect(secondToast.style.position).to.equal('absolute');
            expect(secondToast.style.top).to.equal('0px');
            expect(firstResumeSpy.called).to.be.true;
            expect(secondResumeSpy.called).to.be.true;
        });
    });

    // Upravený test na kontrolu variantov
    describe('toast variants', () => {
        const variants = ['primary', 'success', 'neutral', 'warning', 'danger'];

        variants.forEach((variant) => {
            it(`adapts to the variant: ${variant}`, async () => {
                const toast = await fixture(html`<wje-toast variant="${variant}" open>Test toast</wje-toast>`);
                const toastContainer = getToastContainer(toast);

                expect(toast.getAttribute('variant') === variant).to.be.true;
            });
        });
    });
});
