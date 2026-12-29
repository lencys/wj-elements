```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <wje-status color="success">
      <span slot="start">Dostupnosť</span>
      <wje-icon name="check" size="2x-small"></wje-icon>
      <span slot="end">K dispozícii</span>
    </wje-status>
  );
}
export default Example;
```
