```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-checkbox variant="circle">Circle</wje-checkbox>
      <wje-checkbox variant="circle" checked>Circle checked</wje-checkbox>
      <wje-checkbox variant="circle" disabled>Circle disabled</wje-checkbox>
      <wje-checkbox variant="circle" checked disabled>Circle checked disabled</wje-checkbox>
      <wje-checkbox variant="circle" color="complete" checked>Circle complete checked</wje-checkbox>
      <wje-checkbox variant="circle" color="danger" indeterminate>Circle danger indeterminate</wje-checkbox>
    </>
  );
}
export default Example;
```
