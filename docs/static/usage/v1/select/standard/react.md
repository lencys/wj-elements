```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <wje-select label="Label test" placeholder="Select option" variant="standard">
      <wje-option value="option-1">Option 1</wje-option>
      <wje-option value="option-2">
        Option 2<wje-icon name="heart" slot="end"></wje-icon>
      </wje-option>
      <wje-option value="option-3" selected>
        Option 3
      </wje-option>
      <wje-option value="option-4">Option 4</wje-option>
    </wje-select>
  );
}
export default Example;
```
