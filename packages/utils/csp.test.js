import { expect, oneEvent, waitUntil } from '@open-wc/testing';

describe('CSP with local scripts and Trusted Types', () => {
    it('renders the built icon, tooltip, infinite scroll row and Kanban board', async () => {
        const frame = document.createElement('iframe');
        frame.src = '/tests/fixtures/content-csp.html';
        const loaded = oneEvent(frame, 'load');
        document.body.append(frame);
        try {
            await loaded;
            const component = name => frame.contentDocument.querySelector(name);
            const rendered = (tag, selector) => component(tag)?.shadowRoot?.querySelector(selector);
            // Wait for the master bundle and the WJElement lifecycle before checking lazy content.
            await Promise.all(['wje-icon', 'wje-tooltip', 'wje-infinite-scroll', 'wje-kanban'].map(async tag => {
                await frame.contentWindow.customElements.whenDefined(tag);
                await component(tag).updateComplete;
            }));
            await waitUntil(() => rendered('wje-icon', 'svg'), 'the packaged icon should render');
            await waitUntil(() => rendered('wje-item', '[part="inner"]'), 'the list item should render');
            expect(rendered('wje-tooltip', 'strong').textContent).to.equal('Info');
            expect(component('wje-item').textContent).to.equal('<em>QA</em>');
            expect(rendered('wje-kanban', '.card > div').textContent).to.equal('<b>Review</b>');
            expect(frame.contentWindow.violations).to.deep.equal([]);
        } finally {
            frame.remove();
        }
    });
});
