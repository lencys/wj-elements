```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-masonry cols="2" class="example">
        <div style={{ height: '300px' }}>1</div>
        <div style={{ height: '375px' }}>2</div>
        <div style={{ height: '250px' }}>3</div>
        <div style={{ height: '390px' }}>4</div>
        <div style={{ height: '200px' }}>5</div>
      </wje-masonry>
    </>
  );
}
export default Example;
```
