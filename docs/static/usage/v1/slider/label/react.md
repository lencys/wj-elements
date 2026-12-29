```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-slider min="20" max="80" value="50" bubble>
        <span size="large" slot="label">
          Lorem ipsum
        </span>
      </wje-slider>
    </>
  );
}
export default Example;
```
