```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <wje-reorder>
      <wje-reorder-item>
        <wje-icon name="baseline-density-medium" slot="handle"></wje-icon>
        Reorder item 1
      </wje-reorder-item>
      <wje-reorder-item>
        <wje-icon name="baseline-density-medium" slot="handle"></wje-icon>
        Reorder item 2
      </wje-reorder-item>
      <wje-reorder-item>
        <wje-icon name="baseline-density-medium" slot="handle"></wje-icon>
        Reorder item 3
      </wje-reorder-item>
      <wje-reorder-item>
        <wje-icon name="baseline-density-medium" slot="handle"></wje-icon>
        Reorder item 4
      </wje-reorder-item>
    </wje-reorder>
  );
}
export default Example;
```
