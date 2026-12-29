```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <h5>Default</h5>
      <wje-checkbox checked>Default primary checked</wje-checkbox>
      <wje-checkbox>Default primary</wje-checkbox>
      <wje-checkbox indeterminate>Default primary indeterminate</wje-checkbox>

      <h5>Primary</h5>
      <wje-checkbox color="primary" checked>Default primary checked</wje-checkbox>
      <wje-checkbox color="primary">Default primary</wje-checkbox>
      <wje-checkbox color="primary" indeterminate>Default primary indeterminate</wje-checkbox>

      <h5>Complete</h5>
      <wje-checkbox color="complete" checked>Default complete checked</wje-checkbox>
      <wje-checkbox color="complete">Default complete</wje-checkbox>
      <wje-checkbox color="complete" indeterminate>Default complete indeterminate</wje-checkbox>

      <h5>Success</h5>
      <wje-checkbox color="success" checked>Default success checked</wje-checkbox>
      <wje-checkbox color="success">Default success</wje-checkbox>
      <wje-checkbox color="success" indeterminate>Default success indeterminate</wje-checkbox>

      <h5>Warning</h5>
      <wje-checkbox color="warning" checked>Default warning checked</wje-checkbox>
      <wje-checkbox color="warning">Default warning</wje-checkbox>
      <wje-checkbox color="warning" indeterminate>Default warning indeterminate</wje-checkbox>

      <h5>Danger</h5>
      <wje-checkbox color="danger" checked>Default danger checked</wje-checkbox>
      <wje-checkbox color="danger">Default danger</wje-checkbox>
      <wje-checkbox color="danger" indeterminate>Default danger indeterminate</wje-checkbox>

      <h5>Info</h5>
      <wje-checkbox color="info" checked>Default info checked</wje-checkbox>
      <wje-checkbox color="info">Default info</wje-checkbox>
      <wje-checkbox color="info" indeterminate>Default info indeterminate</wje-checkbox>
    </>
  );
}
export default Example;
```
