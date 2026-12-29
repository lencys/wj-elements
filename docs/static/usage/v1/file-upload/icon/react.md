```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-file-upload max-file-size="10000" accepted-types="mp4" icon style={{ '--wje-file-upload-padding': 'var(--wje-spacing-medium)' } as React.CSSProperties}>
        <wje-icon name="cloud-upload" style={{ '--wje-icon-size': '4rem' } as React.CSSProperties}></wje-icon>
        <p>Drag and drop to upload</p>
      </wje-file-upload>
    </>
  );
}
export default Example;
```
