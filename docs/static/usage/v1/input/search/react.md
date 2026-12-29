```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-input variant="standard" label="Default input" class="example">
        <wje-button fill="solid" slot="end"><wje-icon name="search"></wje-icon></wje-button>
      </wje-input>
      <style>{`
        .example {
          --wje-input-slot-padding-inline: 0 !important;
        }

        .example wje-button {
          --wje-button-border-radius: 0 !important;
          --wje-color-base: #000000 !important;
        }
      `}</style>
    </>
  );
}
export default Example;
```
