```tsx
import React from 'react';

export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: '20rem' }}>
      <wje-tab-group variant="top" aria-label="Account">
        <wje-tab slot="nav" panel="overview">Overview</wje-tab>
        <wje-tab slot="nav" panel="invoices">Invoices</wje-tab>
        <wje-tab slot="nav" panel="payments">Payment methods</wje-tab>
        <wje-tab slot="nav" panel="team">Team members</wje-tab>
        <span slot="more-trigger">More <wje-icon name="chevron-down" aria-hidden="true"></wje-icon></span>

        <wje-tab-panel name="overview">Your plan renews in 15 days.</wje-tab-panel>
        <wje-tab-panel name="invoices">All invoices are paid.</wje-tab-panel>
        <wje-tab-panel name="payments">You pay by bank transfer.</wje-tab-panel>
        <wje-tab-panel name="team">Your team has four members.</wje-tab-panel>
      </wje-tab-group>
    </div>
  );
}
```
