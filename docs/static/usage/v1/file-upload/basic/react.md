```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-file-upload accepted-types="image/*" style={{ '--wje-file-upload-padding': 'var(--wje-spacing-medium)' } as React.CSSProperties}>
        <p>Drag and drop files here</p>
      </wje-file-upload>
    </>
  );
}
export default Example;
```
