import { aTimeout, expect, fixture, html, nextFrame, waitUntil } from '@open-wc/testing';
import { sendKeys, sendMouse } from '@web/test-runner-commands';
import '../../dist/wje-element.js';
import '../../dist/wje-button.js';
import '../../dist/wje-icon.js';
import '../../dist/wje-dialog.js';
import '../../dist/wje-toast.js';

describe('<wje-toast> above modal dialogs', () => {
    let toasts;
    let dialogs;

    beforeEach(async () => {
        toasts = [];
        dialogs = [];
        await sendMouse({ type: 'move', position: [1, 1] });
    });

    afterEach(async () => {
        toasts.forEach((toast) => {
            toast.hide();
            toast.remove();
            toast.toastStack.remove();
        });
        dialogs.forEach((dialog) => {
            dialog.dialog?.close();
            dialog.remove();
        });
        await nextFrame();
    });

    /**
     * Creates a WJ dialog with a focusable field and opens its native modal.
     * @returns The opened dialog component.
     */
    async function openDialog() {
        const dialog = await fixture(html`
            <wje-dialog headline="Edit questionnaire">
                <input aria-label="Questionnaire title" value="Draft" />
            </wje-dialog>
        `);
        dialogs.push(dialog);
        dialog.onOpen();
        await waitUntil(() => dialog.dialog?.open, 'The WJ dialog should be open');
        return dialog;
    }

    /**
     * Starts a notification through the same component API used by window.notify.
     * @param duration Automatic dismissal delay in milliseconds.
     * @returns The visible notification.
     */
    async function startToast(duration = 0) {
        const toast = document.createElement('wje-toast');
        toast.textContent = 'The questionnaire could not be published.';
        toast.setAttribute('closable', '');
        toast.setAttribute('color', 'danger');
        toast.setAttribute('duration', String(duration));
        toasts.push(toast);
        await toast.start();
        await waitUntil(
            () => toast.closeBtn?.shadowRoot?.querySelector('button')?.getBoundingClientRect().width > 0,
            'The toast close control should be rendered'
        );
        return toast;
    }

    /**
     * Clicks the rendered close control using browser hit testing.
     * @param toast The notification to dismiss.
     * @param remaining Number of notifications that should remain in the stack.
     * @returns Resolves after the notification is removed.
     */
    async function closeByPointer(toast, remaining = 0) {
        await waitUntil(
            () => toast.closeBtn?.shadowRoot?.querySelector('button')?.getBoundingClientRect().width > 0,
            'The toast close control should be rendered after moving its stack'
        );
        await nextFrame();
        const button = toast.closeBtn.shadowRoot.querySelector('button');
        const rect = button.getBoundingClientRect();
        expect(rect.top).to.be.at.least(0);
        expect(rect.right).to.be.at.most(window.innerWidth);
        await sendMouse({
            type: 'click',
            position: [Math.round(rect.left + rect.width / 2), Math.round(rect.top + rect.height / 2)],
        });
        await waitUntil(() => !toast.isConnected, 'Clicking the toast close control should remove it');
        expect(toast.toastStack.isConnected).to.equal(remaining > 0);
        expect(toast.toastStack.querySelectorAll('wje-toast').length).to.equal(remaining);
    }

    it('allows pointer dismissal above a WJ modal without closing the dialog or stealing input focus', async () => {
        const dialog = await openDialog();
        const input = dialog.querySelector('input');
        input.focus();

        const toast = await startToast();
        expect(document.activeElement).to.equal(input);
        await closeByPointer(toast);
        expect(dialog.dialog.open).to.equal(true);
    });

    it('keeps stacked window.notify notifications independently closable above a modal', async () => {
        const dialog = await openDialog();
        const input = dialog.querySelector('input');
        input.focus();
        const notifications = [];

        for (const message of ['First publication error', 'Second publication error']) {
            const toast = Object.assign(document.createElement('wje-toast'), {
                textContent: message,
                countdown: true,
                closable: true,
                color: 'danger',
                duration: 10000,
                stacked: true,
                stackPosition: 'top-center',
            });
            toasts.push(toast);
            notifications.push(toast);
            document.body.append(toast);
            await toast.start();
        }

        const [older, newer] = notifications;
        await waitUntil(
            () => newer.closeBtn?.shadowRoot?.querySelector('button')?.getBoundingClientRect().width > 0,
            'The stacked notification should be rendered'
        );
        expect(document.activeElement).to.equal(input);
        expect(newer.toastStack).to.equal(older.toastStack);
        const rect = newer.getBoundingClientRect();
        await sendMouse({ type: 'move', position: [Math.round(rect.left + 12), Math.round(rect.top + rect.height / 2)] });
        await aTimeout(250);

        await closeByPointer(newer, 1);
        expect(older.open).to.equal(true);
        expect(dialog.dialog.open).to.equal(true);
        await closeByPointer(older);
        expect(dialog.dialog.open).to.equal(true);
    });

    it('allows keyboard dismissal above an open WJ modal', async () => {
        const dialog = await openDialog();
        const toast = await startToast();
        const button = toast.closeBtn.shadowRoot.querySelector('button');

        button.focus();
        expect(toast.closeBtn.shadowRoot.activeElement).to.equal(button);
        await sendKeys({ press: 'Enter' });
        await waitUntil(() => !toast.isConnected, 'The keyboard should dismiss the notification');
        expect(dialog.dialog.open).to.equal(true);
        expect(toast.toastStack.isConnected).to.equal(false);
    });

    it('keeps a previously shown notification clickable when a modal opens later', async () => {
        const toast = await startToast();
        const dialog = await openDialog();

        await nextFrame();
        await closeByPointer(toast);
        expect(dialog.dialog.open).to.equal(true);
    });

    it('follows modal opening order instead of DOM order and returns to the earlier modal', async () => {
        const first = await openDialog();
        first.dialog.close();
        const second = await openDialog();
        const toast = await startToast();

        first.onOpen();
        await waitUntil(() => first.dialog.open, 'The earlier DOM dialog should be opened last');
        await waitUntil(
            () => first.dialog.contains(toast),
            'The notification should follow the last opened modal, even when it appears first in the DOM'
        );
        first.close();
        await waitUntil(() => !first.dialog.open, 'The last modal should close');
        await waitUntil(() => second.dialog.contains(toast), 'The notification should return to the remaining modal');
        await closeByPointer(toast);
        expect(second.dialog.open).to.equal(true);
    });

    it('finds the remaining modal when both dialogs predate the toast and the top dialog is removed', async () => {
        const first = await openDialog();
        const second = await openDialog();
        const toast = await startToast();
        second.remove();

        await waitUntil(
            () => first.dialog.contains(toast),
            'The notification should remain interactive above the earlier modal after removing the top one'
        );
        await closeByPointer(toast);
        expect(first.dialog.open).to.equal(true);
    });

    it('resumes a hovered notification when moving it leaves the pointer outside its new bounds', async () => {
        const dialog = await fixture(html`
            <wje-dialog headline="Edit questionnaire" style="--wje-toast-stack-width: 150px">
                <input aria-label="Questionnaire title" value="Draft" />
            </wje-dialog>
        `);
        dialogs.push(dialog);
        const toast = await startToast(800);
        const rect = toast.getBoundingClientRect();
        await sendMouse({ type: 'move', position: [Math.round(rect.left + 12), Math.round(rect.top + rect.height / 2)] });
        await waitUntil(() => toast.isTimerPaused, 'Hovering should pause the notification');
        await aTimeout(300);
        dialog.onOpen();

        await waitUntil(() => dialog.dialog.contains(toast), 'The paused notification should move into the modal');
        await waitUntil(() => !toast.isTimerPaused, 'Moving away from the pointer should resume the notification');
        await waitUntil(() => !toast.isConnected, 'The notification should dismiss after its resumed timeout');
        expect(dialog.dialog.open).to.equal(true);
        expect(toast.toastStack.isConnected).to.equal(false);
    });

    it('keeps the close control working when the modal closes before the notification', async () => {
        const dialog = await openDialog();
        const toast = await startToast();
        dialog.close();

        await waitUntil(() => !dialog.dialog.open, 'The WJ modal should close');
        await waitUntil(() => toast.toastStack.parentElement === document.body, 'The toast should return to the document');
        await closeByPointer(toast);
    });

    it('keeps the close control working when the WJ dialog is removed', async () => {
        const dialog = await openDialog();
        const toast = await startToast();
        dialog.remove();

        await waitUntil(
            () => toast.isConnected && toast.toastStack.parentElement === document.body,
            'Removing the dialog should preserve its notification'
        );
        await closeByPointer(toast);
    });

    it('preserves an explicit pause across modal changes until resume is called', async () => {
        const toast = await startToast(600);
        toast.pause();
        const dialog = await openDialog();
        await waitUntil(() => dialog.dialog.contains(toast), 'The paused toast should move into the modal');
        dialog.close();
        await waitUntil(() => toast.toastStack.parentElement === document.body, 'The paused toast should return to the document');
        await aTimeout(700);

        expect(toast.isConnected).to.equal(true);
        expect(toast.isTimerPaused).to.equal(true);
        toast.resume();
        await waitUntil(() => !toast.isConnected, 'Calling resume should restart the paused timeout');
        expect(toast.toastStack.isConnected).to.equal(false);
    });

    it('preserves the remaining timeout when a modal opens and closes', async () => {
        const toast = await startToast(1000);
        await aTimeout(600);
        const dialog = await openDialog();
        await waitUntil(() => dialog.dialog.contains(toast), 'The timed toast should move into the modal');
        dialog.close();

        await waitUntil(() => !toast.isConnected, 'Moving the toast should not restart its timeout', { timeout: 650 });
        expect(toast.toastStack.isConnected).to.equal(false);
    });

    it('preserves the remaining timeout when its modal host is removed', async () => {
        const dialog = await openDialog();
        const toast = await startToast(1000);
        await aTimeout(600);
        dialog.remove();

        await waitUntil(
            () => toast.isConnected && toast.toastStack.parentElement === document.body,
            'The timed toast should survive removal of the dialog'
        );
        await waitUntil(() => !toast.isConnected, 'Removing the dialog should not restart the timeout', { timeout: 650 });
        expect(toast.toastStack.isConnected).to.equal(false);
    });
});
