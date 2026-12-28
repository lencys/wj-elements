import { expect, fixture, html, oneEvent, waitUntil } from '@open-wc/testing';
import { setViewport } from '@web/test-runner-commands';
import '../../dist/wje-sliding-container.js';

// Keep real viewport changes separate from the suite that overrides window.innerWidth.
describe('<wje-sliding-container> viewport resize', () => {
    it('collapses only the preview on resize and can reopen it when there is room again', async () => {
        const original = { width: window.innerWidth, height: window.innerHeight };
        const wide = { width: 980, height: 680 };
        try {
            await setViewport(wide);
            const stage = await fixture(html`
                <div style="display: flex; width: min(720px, 100vw - 80px); height: 180px; margin-left: 40px">
                    <div style="flex: 1 1 auto; min-width: 0"></div>
                    <wje-sliding-container style="flex: 0 0 auto" max-width="200px" direction="left"
                        expanded-direction="right" expanded-width="300px" variant="in-place" animation-duration="80">
                        <button>Base</button>
                        <input slot="expanded" value="Preview">
                    </wje-sliding-container>
                </div>
            `);
            const el = stage.querySelector('wje-sliding-container');
            const preview = el.querySelector('input');
            await el.updateComplete;
            await el.open();
            expect(await el.expand()).to.equal(true);
            preview.value = 'Unsaved changes';

            const collapsed = oneEvent(el, 'wje-sliding-container:afterCollapse');
            await setViewport({ width: 410, height: wide.height });
            await collapsed;
            expect(el.isOpen).to.equal(true);
            expect(el.isExpanded).to.equal(false);
            expect(el.canExpand()).to.equal(false);
            el.querySelector('button').focus();
            expect(document.activeElement === el.querySelector('button')).to.equal(true);

            await setViewport(wide);
            await waitUntil(() => el.canExpand());
            expect(el.isExpanded).to.equal(false);
            expect(await el.expand()).to.equal(true);
            expect(el.querySelector('input').value).to.equal('Unsaved changes');
            await el.close();
        } finally {
            await setViewport(original);
        }
    });
});
