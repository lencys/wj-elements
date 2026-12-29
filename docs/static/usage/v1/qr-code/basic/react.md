```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <wje-qr-code
      value="https://www.mcdonalds.sk/"
      size="200"
      padding="25"
      foreground="#000000"
      foreground-alpha="1"
      background="#ffffff"
      background-alpha="1"
      level="L"
    >
      <h3 slot="top">Name on top of QR code</h3>
      <h3 slot="bottom">Name on bottom of QR code</h3>
    </wje-qr-code>
  );
}
export default Example;
```
