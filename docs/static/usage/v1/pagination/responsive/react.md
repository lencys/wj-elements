```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <wje-pagination
      style={{ width: 'min(100%, 700px)' }}
      total-items="231"
      page-size="10"
      max-pages="3"
      page-size-options="10,15,25,50"
      show-info
      show-page-size-options
    ></wje-pagination>
  );
}

export default Example;
```
