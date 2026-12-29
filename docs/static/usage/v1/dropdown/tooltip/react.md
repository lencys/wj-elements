```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
    <wje-tooltip id="custom-tooltip" content="Tooltip content" placement="right" selector=".my-selector">
      <wje-dropdown id="custom-dropdown-tooltip" placement="right-start" offset="5" collapsible>
        <wje-button slot="trigger" class="my-selector">CLICK</wje-button>
        <wje-menu class="custom-menu" active>
          <h5 style={{ margin: '0' }}>Petr Rahman</h5>
          <p className="hint-text">Frontend Developer</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris.</p>
        </wje-menu>
      </wje-dropdown>
    </wje-tooltip>
    </>
  );
}
export default Example;
```
