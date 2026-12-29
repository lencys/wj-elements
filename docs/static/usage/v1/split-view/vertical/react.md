```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-split-view vertical>
        <div slot="start">Top</div>
        <div slot="end">Bottom</div>
      </wje-split-view>
    </>
  );
}
export default Example;
```
