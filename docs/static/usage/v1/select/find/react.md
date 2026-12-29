```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-select placeholder="Select options" max-options="1" variant="standard" max-height="200px" find multiple clearable>
        <wje-options url="/api/options" item-value="value" item-text="text" option-array-path="data"></wje-options>
      </wje-select>
      <wje-select placeholder="Select options" variant="standard" max-height="200px" find clearable>
        <wje-options url="/api/options" item-value="value" item-text="text" option-array-path="data"></wje-options>
      </wje-select>
      <wje-select label="Label" placeholder="Select options" max-options="1" max-height="200px" find multiple clearable>
        <wje-options url="/api/options" item-value="value" item-text="text" option-array-path="data"></wje-options>
      </wje-select>
      <wje-select label="Label" placeholder="Select options" max-height="200px" find clearable>
        <wje-options url="/api/options" item-value="value" item-text="text" option-array-path="data"></wje-options>
      </wje-select>
    </>
  );
}
export default Example;
```
