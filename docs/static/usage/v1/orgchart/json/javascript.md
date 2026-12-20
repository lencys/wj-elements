```html
<wje-orgchart
  id="chart"
  aria-label="Orbit Studio"
  style="display: block; min-width: max-content; --wje-orgchart-item-width: 9rem"
></wje-orgchart>

<script type="module">
  // Vite index.html after npm install wj-elements. See StackBlitz for team filters.
  import 'wj-elements/light.css';
  import 'wj-elements/style.css';
  import 'wj-elements/wje-card.js';
  import 'wj-elements/wje-orgchart.js';
  import 'wj-elements/wje-orgchart-item.js';

  const founder = {
    name: 'Maya Chen',
    role: 'Founder',
    reports: [
      {
        name: 'Nina Park', role: 'Design lead', team: 'design',
        reports: [
          { name: 'Leo King', role: 'Designer' },
          { name: 'Eva Rossi', role: 'Researcher' }
        ]
      },
      {
        name: 'Sam Rivera', role: 'Engineering lead', team: 'engineering',
        reports: [
          { name: 'Alex Wu', role: 'Developer' },
          { name: 'Iris Patel', role: 'QA engineer' }
        ]
      }
    ]
  };

  /**
   * @param {object} person A person with a name, role and optional reports.
   * @returns {HTMLElement} A card with any direct reports in its child slot.
   */
  function createItem(person) {
    const item = document.createElement('wje-orgchart-item');
    item.setAttribute('role', 'treeitem');
    const name = document.createElement('strong');
    const role = document.createElement('small');
    name.textContent = person.name;
    role.textContent = person.role;
    item.append(name, role);

    if (person.reports?.length) {
      const children = document.createElement('wje-orgchart');
      children.slot = 'child';
      children.setAttribute('role', 'group');
      children.append(...person.reports.map(createItem));
      item.append(children);
    }

    return item;
  }

  document.querySelector('#chart').append(createItem(founder));
</script>
```
