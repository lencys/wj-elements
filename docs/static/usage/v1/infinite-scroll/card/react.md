```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

const rowTemplate = `
  <wje-col size="6">
    <wje-card>
      <wje-img src="{{image}}"></wje-img>
      <wje-card-header>
        <wje-card-subtitle>{{jobTitle}}</wje-card-subtitle>
        <wje-card-title>{{fullName}}</wje-card-title>
      </wje-card-header>
      <wje-card-content>
        <p>{{description}}</p>
      </wje-card-content>
    </wje-card>
  </wje-col>
`;

/** Pass the literal placeholders to WJ Elements before it loads the first page. */
function setTemplate(element: (HTMLElement & { infiniteScrollTemplate: string }) | null) {
  if (element) element.infiniteScrollTemplate = rowTemplate;
}

function Example() {
  return (
    <wje-infinite-scroll ref={setTemplate} url="/api/users" placement="wje-row" size="20" style={{ padding: '0 1rem' }} height="440px">
      <wje-grid>
        <wje-row wrap></wje-row>
      </wje-grid>
      <wje-icon name="arrow-bar-to-down" size="large" slot="ending"></wje-icon>
      <wje-icon name="loader" size="large" slot="loader"></wje-icon>
    </wje-infinite-scroll>
  );
}
export default Example;
```
