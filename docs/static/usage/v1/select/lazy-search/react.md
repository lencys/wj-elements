```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-select lazy placeholder="Select options" max-options="1" variant="standard" max-height="200px" find multiple clearable>
        <wje-options lazy url="/api/options" item-value="value" item-text="text" lazy-load-size="6"></wje-options>
      </wje-select>
      <wje-select lazy placeholder="Select options" variant="standard" max-height="200px" find clearable>
        <wje-options lazy url="/api/options" item-value="value" item-text="text" lazy-load-size="6"></wje-options>
      </wje-select>
      <wje-select lazy label="Label" placeholder="Select options" max-options="1" max-height="200px" find multiple clearable>
        <wje-options lazy url="/api/options" item-value="value" item-text="text" lazy-load-size="6"></wje-options>
      </wje-select>
      <wje-select lazy label="Label" placeholder="Select options" max-height="200px" find clearable>
        <wje-options lazy url="/api/options" item-value="value" item-text="text" lazy-load-size="6"></wje-options>
      </wje-select>
    </>
  );
}
export default Example;
```
