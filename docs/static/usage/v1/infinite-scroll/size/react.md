```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

const rowTemplate = `
  <wje-tooltip content="{{fullName}}">
    <wje-item>
      <wje-label>
        <h4>{{fullName}}</h4>
        <p>{{jobTitle}}</p>
      </wje-label>
    </wje-item>
  </wje-tooltip>
`;

/** Pass the literal placeholders to WJ Elements before it loads the first page. */
function setTemplate(element: (HTMLElement & { infiniteScrollTemplate: string }) | null) {
  if (element) element.infiniteScrollTemplate = rowTemplate;
}

function Example() {
  return (
    <wje-infinite-scroll ref={setTemplate} url="/api/users" placement="wje-list" size="6">
      <wje-list></wje-list>
    </wje-infinite-scroll>
  );
}
export default Example;
```
