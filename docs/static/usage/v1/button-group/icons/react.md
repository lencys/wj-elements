```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-button-group style={{ marginRight: '1rem' }}>
        <wje-tooltip content="Bold">
          <wje-button>
            <wje-icon slot="icon-only" name="bold"></wje-icon>
          </wje-button>
        </wje-tooltip>
        <wje-tooltip content="Italic">
          <wje-button>
            <wje-icon slot="icon-only" name="italic"></wje-icon>
          </wje-button>
        </wje-tooltip>
        <wje-tooltip content="Bold">
          <wje-button>
            <wje-icon slot="icon-only" name="underline"></wje-icon>
          </wje-button>
        </wje-tooltip>
      </wje-button-group>
      <wje-button-group>
        <wje-tooltip content="Align left">
          <wje-button>
            <wje-icon slot="icon-only" name="align-left"></wje-icon>
          </wje-button>
          </wje-tooltip>
        <wje-tooltip content="Align center">
          <wje-button>
            <wje-icon slot="icon-only" name="align-center"></wje-icon>
          </wje-button>
        </wje-tooltip>
        <wje-tooltip content="Align right">
          <wje-button>
            <wje-icon slot="icon-only" name="align-right"></wje-icon>
          </wje-button>
        </wje-tooltip>
        <wje-tooltip content="Align justify">
          <wje-button>
            <wje-icon slot="icon-only" name="align-justified"></wje-icon>
          </wje-button>
        </wje-tooltip>
      </wje-button-group>
    </>
  );
}
export default Example;
```
