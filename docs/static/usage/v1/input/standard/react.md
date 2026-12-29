```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-input variant="standard" label="Default input"></wje-input>
      <wje-input variant="standard" label="Input with placeholder" placeholder="Enter company name"></wje-input>
      <wje-input variant="standard" label="Input with value" value="Mlynské Nivy 71"></wje-input>
      <wje-input variant="standard" label="Readonly input" value="Bratislava" readonly></wje-input>
      <wje-input variant="standard" label="Disabled input" value="84103" disabled></wje-input>
      <wje-input variant="standard" label="Default input" type="number" minlength="5" message="Toto je moja hlaska" required validate-on-change custom-error-display ></wje-input>
    </>
  );
}
export default Example;
```
