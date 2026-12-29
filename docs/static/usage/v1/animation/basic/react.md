```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-animation name="heartBeat">
        <wje-avatar>
          <wje-img alt="Silhouette of a person's head" src="/img/demos/avatar.svg"></wje-img>
        </wje-avatar>
      </wje-animation>
      <div style={{ marginTop: '1rem' }}>
        <wje-button id="stop">Stop</wje-button>
        <wje-button id="play">Play</wje-button>
      </div>
    </>
  );
}
export default Example;
```
