```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <wje-menu active style={{ maxWidth: '200px' }}>
        <wje-menu-item>
          Menu item
          <wje-icon slot="start" name="home"></wje-icon>
        </wje-menu-item>
        <wje-menu-item>
          Menu item
          <wje-icon slot="end" name="heart"></wje-icon>
        </wje-menu-item>
        <wje-divider style={{ '--wje-divider-spacing': '.5rem' } as React.CSSProperties}></wje-divider>
        <wje-menu-item>Menu item</wje-menu-item>
        <wje-menu-item>Menu item</wje-menu-item>
        <wje-menu-item>Menu item</wje-menu-item>
        <wje-divider style={{ '--wje-divider-spacing': '.5rem' } as React.CSSProperties}></wje-divider>
        <wje-menu-label>Next menu</wje-menu-label>
        <wje-menu-item>
          Menu item
          <wje-menu slot="submenu">
            <wje-menu-item>Menu item</wje-menu-item>
            <wje-menu-item>
              Menu item
              <wje-menu slot="submenu">
                <wje-menu-item>Menu item</wje-menu-item>
                <wje-menu-item>Menu item</wje-menu-item>
                <wje-menu-item>Menu item</wje-menu-item>
              </wje-menu>
            </wje-menu-item>
            <wje-menu-item>Menu item</wje-menu-item>
          </wje-menu>
        </wje-menu-item>
        <wje-menu-item>
          Menu item
          <wje-menu slot="submenu">
            <wje-menu-item>Menu item</wje-menu-item>
            <wje-menu-item>
              Menu item
              <wje-menu slot="submenu">
                <wje-menu-item>Menu item</wje-menu-item>
                <wje-menu-item>Menu item</wje-menu-item>
                <wje-menu-item>Menu item</wje-menu-item>
              </wje-menu>
            </wje-menu-item>
            <wje-menu-item>Menu item</wje-menu-item>
          </wje-menu>
        </wje-menu-item>
      </wje-menu>
    </>
  );
}
export default Example;
```
