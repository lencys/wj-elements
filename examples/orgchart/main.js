import 'wj-elements/light.css';
import 'wj-elements/dark.css';
import 'wj-elements/style.css';
import 'wj-elements/wje-avatar.js';
import 'wj-elements/wje-button.js';
import 'wj-elements/wje-button-group.js';
import 'wj-elements/wje-card.js';
import 'wj-elements/wje-orgchart.js';
import 'wj-elements/wje-orgchart-item.js';
import './style.css';
import founder from './team.json';

const chart = document.querySelector('#chart');
const viewport = chart.parentElement;
const template = document.querySelector('#person');
const filters = document.querySelector('wje-button-group');

/**
 * Builds one person card and places direct reports in its child slot.
 * @param {object} person A person from team.json with a name, role and optional reports.
 * @returns {HTMLElement} The org chart item for this branch.
 */
function createItem(person) {
    const item = document.importNode(template.content.firstElementChild, true);
    item.querySelector('wje-avatar').label = person.name;
    item.querySelector('strong').textContent = person.name;
    item.querySelector('small').textContent = person.role;

    if (person.reports?.length) {
        const children = document.createElement('wje-orgchart');
        children.slot = 'child';
        children.setAttribute('role', 'group');
        children.append(...person.reports.map(createItem));
        item.append(children);
    }

    return item;
}

/**
 * Keeps the founder in view and shows only the selected branch, or all teams.
 * @param {CustomEvent} event The wje-button:click event from the filter group.
 */
function filterTeam(event) {
    const team = event.target.dataset.team;
    const reports = [];
    for (const lead of founder.reports) {
        if (!team || lead.team === team) reports.push(lead);
    }
    chart.replaceChildren(createItem({ ...founder, reports }));
}

/**
 * Centers the founder when a branch changes size or the viewport narrows.
 */
function centerChart() {
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
}

// Let the iframe finish layout before scrolling, especially in WebKit.
const resize = new ResizeObserver(() => requestAnimationFrame(centerChart));
resize.observe(viewport);
resize.observe(chart);
filters.addEventListener('wje-button:click', filterTeam);
chart.append(createItem(founder));
