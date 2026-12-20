export const toastStacks = new Set();
let toastFrame = null;

/**
 * Finds a modal through slots and shadow roots.
 * @param {Element|null} element The focused or hit-tested element.
 * @returns {HTMLDialogElement|null} The containing modal, if any.
 */
const findToastModal = (element) => {
    for (; element; element = element.assignedSlot || element.parentNode || element.host) {
        if (element instanceof HTMLDialogElement && element.matches(':modal')) return element;
    }
    return null;
};

/**
 * Keeps active notification stacks above the focused modal without making them inert.
 * A backdrop hit test also finds a remaining modal when removing another modal clears focus.
 * @returns {void}
 */
export const syncToastLayers = () => {
    cancelAnimationFrame(toastFrame);
    toastFrame = null;

    let focused = document.activeElement;
    while (focused?.shadowRoot?.activeElement) focused = focused.shadowRoot.activeElement;

    let modal = findToastModal(focused);
    if (!modal) {
        let target = document.elementFromPoint(0, 0);
        while (target?.shadowRoot) {
            let child = target.shadowRoot.elementFromPoint(0, 0);
            if (!child || child === target) break;
            target = child;
        }
        modal = findToastModal(target);
    }

    let parent = modal || document.body;
    for (let stack of toastStacks) {
        if (!stack.childElementCount || !stack.parentNode) {
            toastStacks.delete(stack);
            stack.remove();
            continue;
        }

        if (stack.parentNode !== parent) {
            for (let toast of stack.children) {
                toast._stackState ??= {
                    remaining: toast.remainingTime,
                    deadline: (toast.startTime ?? Date.now()) + toast.remainingTime,
                    paused: toast.isTimerPaused,
                    interaction: toast._hoverPaused || stack.dataset.expanded === 'true',
                };
            }
            if (stack.matches(':popover-open')) stack.hidePopover();
            parent.append(stack);
        }

        if (typeof stack.showPopover === 'function' && !stack.matches(':popover-open')) stack.showPopover();
    }

    if (toastStacks.size) toastFrame = requestAnimationFrame(syncToastLayers);
};

/**
 * Updates the stack's expanded-state marker.
 * @param {HTMLDivElement} stack The notification stack.
 * @param {boolean} expanded Whether the stack should be expanded.
 * @returns {void}
 */
const toggleStackExpanded = (stack, expanded) => {
    if (expanded) {
        stack.dataset.expanded = 'true';
        return;
    }

    delete stack.dataset.expanded;
};

/**
 * Pauses notification timers while the stack is expanded and resumes them when collapsed.
 * @param {HTMLDivElement} stack The notification stack.
 * @param {boolean} expanded Whether the stack is expanded.
 * @returns {void}
 */
const syncExpandedStackToasts = (stack, expanded) => {
    Array.from(stack.children)
        .filter((child) => child.tagName === 'WJE-TOAST')
        .forEach((toast) => {
            if (expanded) {
                toast.pause?.();
                return;
            }

            toast.resume?.();
        });
};

/**
 * Updates expansion, notification timers and layout when the stacked state changes.
 * @param {HTMLDivElement} stack The notification stack.
 * @param {boolean} expanded Whether pointer or focus interaction requests expansion.
 * @returns {void}
 */
export const setStackExpandedState = (stack, expanded) => {
    let shouldExpand = stack.dataset.stacked === 'true' && expanded;
    let isExpanded = stack.dataset.expanded === 'true';

    if (shouldExpand === isExpanded) {
        return;
    }

    toggleStackExpanded(stack, shouldExpand);
    syncExpandedStackToasts(stack, shouldExpand);
    stack.updateToastLayout?.();
};

/**
 * Synchronizes stack expansion with its current pointer and keyboard focus state.
 * @param {HTMLDivElement} stack The notification stack.
 * @returns {void}
 */
export const syncStackExpandedState = (stack) => {
    setStackExpandedState(stack, stack.matches(':hover') || stack.matches(':focus-within'));
};
