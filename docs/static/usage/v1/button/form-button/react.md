```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <form name="test-form" id="test-form">
      <wje-input name="default" label="Default input"></wje-input>
      <wje-input name="withValue" label="Input with value" value="Mlynské Nivy 71"></wje-input>
      <wje-input name="readonly" label="Readonly input" value="Bratislava" readonly></wje-input>
      <wje-input name="disabled" label="Disabled input" value="84103" disabled></wje-input>
      <wje-input name="defaultNumber" label="Default input" type="number" minlength="5" message="Toto je moja hlaska" required validate-on-change custom-error-display ></wje-input>
      <wje-button type="reset">Reset</wje-button>
      <wje-button type="submit" color="primary">Submit</wje-button>
    </form>
  );
}
export default Example;
```
