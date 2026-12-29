```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-divider style={{ '--wje-divider-spacing': '1rem' } as React.CSSProperties}></wje-divider>
      <wje-menu active style={{ maxWidth: '200px' }}>
        <wje-menu-item>
          Menu item
        </wje-menu-item>
        <wje-menu-item>
          Menu item
          <wje-icon slot="end" name="heart"></wje-icon>
        </wje-menu-item>
        <wje-divider style={{ '--wje-divider-spacing': '.5rem' } as React.CSSProperties}></wje-divider>
        <wje-menu-item>Menu item</wje-menu-item>
        <wje-menu-item>Menu item</wje-menu-item>
      </wje-menu>
    </>
  );
}
export default Example;
```
