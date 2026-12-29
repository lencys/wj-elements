```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-format-digital value="900000">
        <span slot="start">Nahraných: </span>
      </wje-format-digital>
      <wje-format-digital value="9900000">
        <span slot="start">&nbsp;z </span>
      </wje-format-digital>
    </>
  );
}
export default Example;
```
