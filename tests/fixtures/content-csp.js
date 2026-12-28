const violations = [];
document.addEventListener('securitypolicyviolation', event => violations.push(event.violatedDirective));
window.translations = new Map();
const scroll = document.querySelector('wje-infinite-scroll');
const board = document.querySelector('wje-kanban');
scroll.setCustomData = () => [{ id: 1, name: '<em>QA</em>' }];
board.getPages = async () => [{ id: 'one', status: { name: 'Today' }, body: '<b>Review</b>' }];
window.violations = violations;
await import('../../dist/wje-master.js');
