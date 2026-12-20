```tsx
import React from 'react';
import { Button } from '@elements/react';
function Example() {
  return (
    <wje-button id="custom">Custom
    <style>
      wje-button#custom {
        --wje-color-base: #000000;
        --wje-button-border-color: #0af4fc;
        --wje-button-border-radius: 0;
        --wje-button-font-weight: 700;
        --wje-button-line-height: 24px;
        --wje-color-contrast: #0af4fc;
        --wje-padding-top: 1rem;
        --wje-padding-start: .7rem;
        --wje-padding-end: .7rem;
        --wje-padding-bottom: 1rem;
      }
    </style>
    </wje-button>
  );
}
export default Example;
```
