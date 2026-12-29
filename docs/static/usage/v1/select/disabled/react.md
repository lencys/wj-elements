```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-select placeholder="Select option" label="Label" disabled style={{ marginBottom: '1rem' }}>
        <wje-option value="option-1">Option 1</wje-option>
        <wje-option value="option-2" selected>Option 2</wje-option>
        <wje-option value="option-3">Option 3</wje-option>
        <wje-option value="option-4">Option 4</wje-option>
      </wje-select>

      <wje-select placeholder="Select option" variant="standard" disabled>
        <wje-option value="option-1">Option 1</wje-option>
        <wje-option value="option-2" selected>Option 2</wje-option>
        <wje-option value="option-3">Option 3</wje-option>
        <wje-option value="option-4">Option 4</wje-option>
      </wje-select>
    </>
  );
}
export default Example;
```
