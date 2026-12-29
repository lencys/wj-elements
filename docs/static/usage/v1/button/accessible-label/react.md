```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-button label="Close">
        <wje-icon slot="icon-only" name="x"></wje-icon>
      </wje-button>

      <wje-button label="Add to favorites" fill="outline">
        <wje-icon slot="icon-only" name="star"></wje-icon>
      </wje-button>
    </>
  );
}

export default Example;
```
