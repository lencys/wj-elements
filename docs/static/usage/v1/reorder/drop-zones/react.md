```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <wje-reorder>
      <wje-reorder-dropzone>
        <wje-reorder-item>Reorder item 1</wje-reorder-item>
        <wje-reorder-item>Reorder item 2</wje-reorder-item>
        <wje-reorder-item>Reorder item 3</wje-reorder-item>
        <wje-reorder-item>Reorder item 4</wje-reorder-item>
      </wje-reorder-dropzone>

      <wje-reorder-dropzone>
        <wje-reorder-item>test item 1</wje-reorder-item>
        <wje-reorder-item>test item 2</wje-reorder-item>
        <wje-reorder-item>test item 3</wje-reorder-item>
        <wje-reorder-item>test item 4</wje-reorder-item>
      </wje-reorder-dropzone>
    </wje-reorder>
  );
}
export default Example;
```
