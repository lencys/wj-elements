```jsx
// React 19 App.jsx after npm install wj-elements. See StackBlitz for team filters.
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
 * @returns {React.ReactElement} A card with any direct reports in its child slot.
 */
function createItem(person) {
  return (
    <wje-orgchart-item key={person.name} role="treeitem">
      <strong>{person.name}</strong>
      <small>{person.role}</small>
      {person.reports?.length > 0 && (
        <wje-orgchart slot="child" role="group">
          {person.reports.map(createItem)}
        </wje-orgchart>
      )}
    </wje-orgchart-item>
  );
}

/** @returns {React.ReactElement} The chart for Orbit Studio. */
export default function App() {
  return (
    <wje-orgchart
      aria-label="Orbit Studio"
      style={{ display: 'block', minWidth: 'max-content', '--wje-orgchart-item-width': '9rem' }}
    >
      {createItem(founder)}
    </wje-orgchart>
  );
}
```
