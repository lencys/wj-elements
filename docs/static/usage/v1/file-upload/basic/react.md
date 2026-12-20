```tsx
import React from 'react';
import FileUpload from '@elements/react';

function Example() {
  return (
    <>
      <wje-file-upload accepted-types="image/*" style="--wje-file-upload-padding: var(--wje-spacing-medium);">
        <p>Drag and drop files here</p>
      </wje-file-upload>
    </>
  );
}
export default Example;
```
