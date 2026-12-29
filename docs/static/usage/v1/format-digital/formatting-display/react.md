```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-format-digital value="9900"></wje-format-digital>
      <br />
      short<wje-format-digital value="9900" unit-display="short"></wje-format-digital>
      <br />
      narrow<wje-format-digital value="9900" unit-display="narrow"></wje-format-digital>
      <br />
      long<wje-format-digital value="9900" unit-display="long"></wje-format-digital>
    </>
  );
}
export default Example;
```
