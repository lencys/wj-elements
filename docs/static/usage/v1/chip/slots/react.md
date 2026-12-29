```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-chip>
        <wje-avatar slot="start">
          <wje-img src="/img/demos/avatar.svg"></wje-img>
        </wje-avatar>
        <wje-label>Avatar Chip</wje-label>
        <wje-icon slot="end" name="circle-xmark"></wje-icon>
      </wje-chip>

      <wje-chip removable>
        <wje-icon slot="start" name="location-pin" color="complete"></wje-icon>
        <wje-label>Icon Chip</wje-label>
      </wje-chip>
    </>
  );
}
export default Example;
```
