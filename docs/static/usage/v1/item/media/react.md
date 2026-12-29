```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-item>
        <wje-avatar slot="start">
          <wje-img alt="Silhouette of a person's head" src="/img/demos/avatar.svg"></wje-img>
        </wje-avatar>
        <wje-label> Avatar Item </wje-label>
      </wje-item>

      <wje-item>
        <wje-thumbnail slot="start">
          <wje-img alt="Silhouette of mountains" src="/img/demos/thumbnail.svg"></wje-img>
        </wje-thumbnail>
        <wje-label> Thumbnail Item </wje-label>
      </wje-item>
    </>
  );
}
export default Example;
```
