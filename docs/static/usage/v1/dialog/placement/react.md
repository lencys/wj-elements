```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-button dialog="open-modal-1">Open Slide Up</wje-button>
      <wje-button dialog="open-modal-2">Open Stick Up</wje-button>
      <wje-button dialog="open-modal-3">Open Fill In</wje-button>
      <wje-button dialog="open-modal-4">Open Slide Left</wje-button>
      <wje-button dialog="open-modal-5">Open Slide Right</wje-button>

      <wje-dialog trigger="open-modal-1" href="/nejaka-url/" placement="slide-up">
        <h2>Lorem ipsum dolor sit amet</h2>
        <p>...</p>
        <p>...</p>
      </wje-dialog>

      <wje-dialog trigger="open-modal-2" href="/nejaka-url/" placement="stick-up">
        <h2>Lorem ipsum dolor sit amet</h2>
        <p>...</p>
        <p>...</p>
      </wje-dialog>

      <wje-dialog trigger="open-modal-3" href="/nejaka-url/" placement="fill-in">
        <h2>Lorem ipsum dolor sit amet</h2>
        <p>...</p>
        <p>...</p>
      </wje-dialog>

      <wje-dialog trigger="open-modal-4" href="/nejaka-url/" placement="slide-left">
        <h2>Lorem ipsum dolor sit amet</h2>
        <p>...</p>
        <p>...</p>
      </wje-dialog>

      <wje-dialog trigger="open-modal-5" href="/nejaka-url/" placement="slide-right">
        <h2>Lorem ipsum dolor sit amet</h2>
        <p>...</p>
        <p>...</p>
        <p>...</p>
        <p>...</p>
      </wje-dialog>
    </>
  );
}
export default Example;
```
