```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-format-digital value="99" unit="bit"></wje-format-digital>
      <br />
      <wje-format-digital value="9900" unit="bit"></wje-format-digital>
      <br />
      <wje-format-digital value="9900000" unit="bit"></wje-format-digital>
      <br />
      <wje-format-digital value="9900000000" unit="bit"></wje-format-digital>
    </>
  );
}
export default Example;
```
