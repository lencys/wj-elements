```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-masonry cols="2" gap="2" class="example" id="example-gap">
        <div style={{ height: '300px' }}>1</div>
        <div style={{ height: '375px' }}>2</div>
        <div style={{ height: '250px' }}>3</div>
        <div style={{ height: '377px' }}>4</div>
        <div style={{ height: '200px' }}>5</div>
      </wje-masonry>
      <style>{`
        #example-gap div {
          color: var(--wje-color-white);
          background: var(--wje-color-danger);
        }
      `}</style>
    </>
  );
}
export default Example;
```
