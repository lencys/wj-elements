import { expect, oneEvent } from '@open-wc/testing';
import '../../dist/wje-infinite-scroll.js';
import '../../dist/wje-tooltip.js';

describe('Infinite Scroll item rendering', () => {
    let scroll;
    let fetch;

    beforeEach(() => {
        fetch = window.fetch;
        scroll = document.createElement('wje-infinite-scroll');
    });

    afterEach(() => {
        scroll.remove();
        window.fetch = fetch;
    });

    it('binds API fields as text and single attribute values and preserves placement, pagination and clicks', async () => {
        const name = 'Eva "<em>QA</em>" & Ján';
        const data = { totalPages: 1, content: [{ id: 8, user: { name } }] };
        let request;
        window.fetch = (url, options) => {
            request = { url, options };
            return Promise.resolve(new Response(JSON.stringify(data)));
        };
        scroll.setAttribute('url', '/users?team=qa');
        scroll.setAttribute('size', '5');
        scroll.setAttribute('placement', 'section');
        scroll.innerHTML = `<section><template iterate>
            <wje-item data-id="{{id}}" title="{{user.name}}"><b>{{user.name}}</b></wje-item>
        </template></section>`;
        const finished = oneEvent(scroll, 'wje-infinite-scroll:finish');
        document.body.append(scroll);
        expect((await finished).detail.content[0].user.name).to.equal(name);
        expect(request.url).to.equal('/users?team=qa&page=0&size=5');
        expect(request.options.signal).to.be.instanceOf(AbortSignal);
        const row = scroll.querySelector('section > wje-item');
        expect(row.dataset.id).to.equal('8');
        expect(row.title).to.equal(name);
        expect(row.getAttributeNames()).to.deep.equal(['data-id', 'title']);
        expect(row.querySelector('b').textContent).to.equal(name);
        expect(row.querySelector('em')).to.equal(null);
        const clicked = oneEvent(scroll, 'wje-infinite-scroll:click-item');
        row.click();
        expect((await clicked).detail.context).to.equal(row);
    });

    it('retains the tooltip example while passing API fields as literal text through content', async () => {
        const fullName = 'Erik <em>R&D</em>';
        scroll.setCustomData = () => [{ id: 1, fullName }];
        scroll.innerHTML = `<template iterate>
            <wje-tooltip content="{{fullName}}"><wje-item>{{fullName}}</wje-item></wje-tooltip>
        </template>`;
        const finished = oneEvent(scroll, 'wje-infinite-scroll:finish');
        document.body.append(scroll);
        await finished;
        const tooltip = scroll.querySelector('wje-tooltip');
        await tooltip.updateComplete;
        expect(tooltip.querySelector('wje-item').textContent).to.equal(fullName);
        expect(tooltip.native.textContent).to.equal(fullName);
        expect(tooltip.native.querySelector('em')).to.equal(null);
    });

    it('supports app templates assigned in setCustomData, custom renderers and manual item updates', async () => {
        const markup = '<wja-wall-post post-id="{{id}}" status="{{status}}">{{title}}</wja-wall-post>';
        scroll.setCustomData = () => {
            scroll.infiniteScrollTemplate = markup;
            return { data: [{ id: 2, status: 'new', title: '<i>Review</i>' }] };
        };
        scroll.customForeach = items => items.forEach(item => scroll.append(scroll.dataToHtml(item)));
        const finished = oneEvent(scroll, 'wje-infinite-scroll:finish');
        document.body.append(scroll);
        await finished;
        expect(scroll.infiniteScrollTemplate).to.equal(markup);
        const row = scroll.firstElementChild;
        expect(row.localName).to.equal('wja-wall-post');
        expect(row.getAttribute('post-id')).to.equal('2');
        expect(row.getAttribute('status')).to.equal('new');
        expect(row.textContent).to.equal('<i>Review</i>');
        expect(row.childElementCount).to.equal(0);

        const extra = { id: 3, status: 'done', title: 'R&D' };
        scroll.addItem(extra, 'afterbegin');
        expect(scroll.firstElementChild.textContent).to.equal(extra.title);
        expect(row.textContent).to.equal('<i>Review</i>');
        scroll.removeItem(extra);
        expect(scroll.firstElementChild).to.equal(row);
        scroll.reset();
        expect(scroll.childElementCount).to.equal(0);
    });

    it('does not re-evaluate row tokens, replacement syntax or inherited values', () => {
        scroll.infiniteScrollTemplate = '<p>{{a}}|{{b}}|{{a}}|{{empty.val}}|{{user.group}}|{{user.count}}|{{active}}</p>';
        const user = Object.create({ group: 'inherited' });
        user.count = 0;
        const row = scroll.dataToHtml({ a: '{{b}} $&', b: 'ok', empty: null, user, active: false });
        expect(row.textContent).to.equal('{{b}} $&|ok|{{b}} $&|||0|false');
    });

    it('validates complete URLs by destination and keeps approved links and images', () => {
        scroll.infiniteScrollTemplate = `<div>
            <a href="{{scheme}}:{{target}}">{{title}}</a>
            <img src="{{image}}" alt="{{title}}"><wje-img src="{{image}}"></wje-img>
            <wje-icon src="{{icon}}"></wje-icon>
        </div>`;
        const row = scroll.dataToHtml({ scheme: 'mailto', target: 'user@example.org', title: 'R&D',
            image: '/team/photo.png', icon: 'https://example.org/team.svg' });
        expect(row.querySelector('a').getAttribute('href')).to.equal('mailto:user@example.org');
        expect(row.querySelector('img').getAttribute('src')).to.equal('/team/photo.png');
        expect(row.querySelector('wje-img').getAttribute('src')).to.equal('/team/photo.png');
        expect(row.querySelector('wje-icon').getAttribute('src')).to.equal('https://example.org/team.svg');
        const omitted = scroll.dataToHtml({ scheme: 'file', target: '/docs', image: 'mailto:team@example.org',
            icon: 'data:text/plain,Hello' });
        expect(omitted.querySelector('[href], [src]')).to.equal(null);
    });

    it('omits unsupported dynamic attributes and skips raw text and SVG bindings', () => {
        scroll.infiniteScrollTemplate = `<div onclick="{{text}}" style="{{text}}" aria-label="{{text}}">
            <style>{{text}}</style><iframe srcdoc="{{text}}"></iframe>
            <svg viewBox="0 0 24 24"><text>{{text}}</text></svg>
        </div>`;
        const row = scroll.dataToHtml({ text: 'Example' });
        expect(row.getAttributeNames()).to.deep.equal(['aria-label']);
        expect(row.getAttribute('aria-label')).to.equal('Example');
        expect(row.querySelector('iframe').hasAttribute('srcdoc')).to.equal(false);
        expect(row.querySelector('style').textContent).to.equal('');
        expect(row.querySelector('svg').getAttribute('viewBox')).to.equal('0 0 24 24');
        expect(row.querySelector('text').textContent).to.equal('');
    });

    it('serializes the public interpolate result without inserting row markup', () => {
        const result = scroll.interpolate('<b title="{{user.name}}">{{user.name}}</b>', {
            user: { name: '"<i>Sample</i>"' },
        });
        const template = document.createElement('template');
        template.innerHTML = result;
        const row = template.content.firstElementChild;
        expect(row.title).to.equal('"<i>Sample</i>"');
        expect(row.textContent).to.equal(row.title);
        expect(row.childElementCount).to.equal(0);
    });

    it('rejects unsupported API protocols before starting a request', async () => {
        let calls = 0;
        window.fetch = () => {
            calls++;
            return Promise.resolve(new Response('[]'));
        };
        scroll.url = 'file:///records.json';
        const error = await scroll.getPages(0).catch(reason => reason);
        expect(error).to.be.instanceOf(TypeError);
        expect(calls).to.equal(0);
    });

    it('sets only the height property and preserves other application styles', () => {
        scroll.style.margin = '2px';
        scroll.height = '240px';
        scroll.beforeDraw();
        expect(scroll.style.height).to.equal('240px');
        scroll.height = '240px; margin: 20px';
        scroll.beforeDraw();
        expect(scroll.style.margin).to.equal('2px');
    });

    it('keeps failure details out of console output and discards inherited response arrays', async () => {
        const lines = [];
        const original = console.error;
        try {
            console.error = (...args) => lines.push(args);
            scroll.setCustomData = () => Promise.reject(new Error('Example data'));
            await scroll.loadPages(0);
            expect(lines).to.deep.equal([['Unable to load infinite scroll items.']]);
            scroll.setCustomData = () => Object.create({ totalPages: 4, data: [{ id: 'one' }], content: [{ id: 'two' }] });
            let rows;
            scroll.customForeach = items => { rows = items; };
            await scroll.loadPages(0);
            expect(rows).to.deep.equal([]);
            expect(scroll.totalPages).to.equal(0);
        } finally {
            console.error = original;
        }
    });
});
