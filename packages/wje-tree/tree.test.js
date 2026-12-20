import { expect, fixture, aTimeout } from '@open-wc/testing';
import '../../dist/wje-tree.js';
import '../../dist/wje-tree-item.js';

describe('Tree Component', () => {
    it('should set and get the selection attribute correctly', async () => {
        const el = await fixture('<wje-tree selection="multiple"></wje-tree>');
        expect(el.selection).to.equal('multiple');
        el.selection = 'single';
        expect(el.selection).to.equal('single');
    });

    it('should default to single selection mode if no selection attribute is set', async () => {
        const el = await fixture('<wje-tree></wje-tree>');
        expect(el.selection).to.equal('single');
    });

    it('should set ARIA role and multiselectable on host', async () => {
        const el = await fixture('<wje-tree selection="multiple"></wje-tree>');
        await el.updateComplete;

        expect(el.getAttribute('role')).to.equal('tree');
        expect(el.getAttribute('aria-multiselectable')).to.equal('true');
    });

    it('should call beforeDraw method and update tree items selection state', async () => {
        const el = await fixture('<wje-tree selection="multiple"></wje-tree>');
        const item = document.createElement('wje-tree-item');
        el.appendChild(item);
        el.beforeDraw();
        expect(item.selection).to.equal('multiple');
    });

    it('should handle click event and select the clicked item in single selection mode', async () => {
        const el = await fixture('<wje-tree selection="single"></wje-tree>');
        const item1 = document.createElement('wje-tree-item');
        const item2 = document.createElement('wje-tree-item');
        el.appendChild(item1);
        el.appendChild(item2);
        el.handleClick({ target: item1, composedPath: () => [] });
        expect(item1.selected).to.be.true;
        expect(item2.selected).to.be.false;
    });

    it('should handle click event and toggle the clicked item in multiple selection mode', async () => {
        const el = await fixture('<wje-tree selection="multiple"></wje-tree>');
        const item1 = await fixture('<wje-tree-item></wje-tree-item>');
        const item2 = await fixture('<wje-tree-item></wje-tree-item>');
        el.appendChild(item1);
        el.appendChild(item2);
        el.handleClick({ target: item1, composedPath: () => [] });
        expect(item1.selected).to.be.true;
        el.handleClick({ target: item1, composedPath: () => [] });
        expect(item1.selected).to.be.false;
    });

    it('should propagate state downwards to child items', async () => {
        const el = await fixture('<wje-tree selection="multiple"></wje-tree>');
        const parentItem = document.createElement('wje-tree-item');
        const childItem = document.createElement('wje-tree-item');
        parentItem.appendChild(childItem);
        el.appendChild(parentItem);
        parentItem.selected = true;
        el.propagateStateDownwards(parentItem);
        expect(childItem.selected).to.be.true;
    });

    it('should update parent state based on child items', async () => {
        const el = await fixture('<wje-tree selection="multiple"></wje-tree>');
        const parentItem = document.createElement('wje-tree-item');
        const childItem1 = document.createElement('wje-tree-item');
        const childItem2 = document.createElement('wje-tree-item');
        parentItem.appendChild(childItem1);
        parentItem.appendChild(childItem2);
        el.appendChild(parentItem);
        childItem1.selected = true;
        el.updateParentState(parentItem);
        expect(parentItem.indeterminate).to.be.true;
        childItem2.selected = true;
        el.updateParentState(parentItem);
        expect(parentItem.selected).to.be.true;
    });

    it('should mark start slot content as a drag handle when reorder is enabled', async () => {
        const el = await fixture(`
          <wje-tree reorder>
            <template>
              <span slot="start">move</span>
            </template>
            <wje-tree-item>Item</wje-tree-item>
          </wje-tree>
        `);

        await el.updateComplete;

        const handle = el.querySelector('wje-tree-item > [slot="start"]');

        expect(handle.getAttribute('draggable')).to.equal('true');
        expect(handle.classList.contains('wje-tree-drag-handle')).to.be.true;
    });

    it('should move items into another item and sync nesting metadata', async () => {
        const el = await fixture(`
          <wje-tree reorder>
            <wje-tree-item id="parent">Parent</wje-tree-item>
            <wje-tree-item id="child">Child</wje-tree-item>
          </wje-tree>
        `);

        await el.updateComplete;

        const parent = el.querySelector('#parent');
        const child = el.querySelector('#child');
        const detail = el.moveItem(child, parent, 'inside');

        expect(detail.from).to.equal(1);
        expect(detail.to).to.equal(0);
        expect(detail.fromIndex).to.equal(1);
        expect(detail.toIndex).to.equal(0);
        expect(detail.position).to.equal('inside');
        expect(detail.itemId).to.equal('child');
        expect(detail.targetId).to.equal('parent');
        expect(detail.fromParentId).to.equal(null);
        expect(detail.toParentId).to.equal('parent');
        expect(detail.order).to.deep.equal(['Child']);
        expect(detail.orderIds).to.deep.equal(['child']);
        expect(detail.orderElements[0].id).to.equal('child');
        expect(child.parentElement).to.equal(parent);
        expect(child.getAttribute('slot')).to.equal('children');
        expect(child.style.getPropertyValue('--wje-tree-item-depth')).to.equal('1');
    });

    it('should keep a collapsed item collapsed after it is moved', async () => {
        const el = await fixture(`
          <wje-tree reorder>
            <wje-tree-item id="parent" expanded>
              Parent
              <wje-tree-item>Child</wje-tree-item>
            </wje-tree-item>
            <wje-tree-item id="target">Target</wje-tree-item>
          </wje-tree>
        `);

        await el.updateComplete;

        const parent = el.querySelector('#parent');
        const target = el.querySelector('#target');

        await parent.updateComplete;
        await target.updateComplete;

        expect(parent.childrenElement.classList.contains('open')).to.be.true;

        parent.toggleChildren();

        expect(parent.expanded).to.be.false;
        expect(parent.childrenElement.classList.contains('open')).to.be.false;

        el.moveItem(parent, target, 'after');
        await aTimeout(50);

        expect(parent.expanded).to.be.false;
        expect(parent.childrenElement.classList.contains('open')).to.be.false;
    });
});
