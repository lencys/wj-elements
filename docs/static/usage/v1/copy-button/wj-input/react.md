```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <wje-input label="Label" id="copy-wje-input" value="I am copy - WJ Input">
      <wje-copy-button for="copy-wje-input" slot="end"></wje-copy-button>
    </wje-input>
  );
}
export default Example;
```
