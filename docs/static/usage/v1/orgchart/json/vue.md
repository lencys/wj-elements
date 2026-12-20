```html
<script>
  // Vue 3 App.vue after npm install wj-elements. See StackBlitz for team filters.
  import { h } from 'vue';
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
   * @returns {import('vue').VNode} A card with any direct reports in its child slot.
   */
  function createItem(person) {
    const content = [h('strong', person.name), h('small', person.role)];
    if (person.reports?.length) {
      content.push(h('wje-orgchart', { slot: 'child', role: 'group' }, person.reports.map(createItem)));
    }
    return h('wje-orgchart-item', { key: person.name, role: 'treeitem' }, content);
  }

  export default {
    /** @returns {import('vue').VNode} The chart for Orbit Studio. */
    render() {
      return h('wje-orgchart', {
        'aria-label': 'Orbit Studio',
        style: { display: 'block', minWidth: 'max-content', '--wje-orgchart-item-width': '9rem' }
      }, [createItem(founder)]);
    }
  };
</script>
```
