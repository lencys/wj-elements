```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-checkbox>Default</wje-checkbox>
      <wje-checkbox checked>Default checked</wje-checkbox>
      <wje-checkbox disabled>Default disabled</wje-checkbox>
      <wje-checkbox checked disabled>Default checked disabled</wje-checkbox>
      <wje-checkbox color="primary" checked>Default primary checked</wje-checkbox>
      <wje-checkbox color="warning">Default warning</wje-checkbox>
    </>
  );
}
export default Example;
```
