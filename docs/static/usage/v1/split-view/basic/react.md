```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-split-view initial="250">
        <div slot="start">Start</div>
        <div slot="end">End</div>
      </wje-split-view>
    </>
  );
}
export default Example;
```
