```tsx
import React from 'react';

export default function Example() {
  return (
    <wje-menu active variant="megamenu" aria-label="Documentation">
      <wje-menu-item href="https://elements.webjet.sk/" aria-current="page" target="_blank" rel="noopener">
        <wje-icon slot="start" name="home"></wje-icon>
        Home
      </wje-menu-item>
      <wje-menu-item manual style={{ '--wje-menu-item-submenu-rotation': '90deg', '--wje-menu-item-submenu-rotation-expanded': '-90deg' } as React.CSSProperties}>
        Forms
        <wje-menu slot="submenu" placement="bottom-start" aria-label="Forms">
          <wje-menu-item href="https://elements.webjet.sk/api/input/" target="_blank" rel="noopener">Input</wje-menu-item>
          <wje-menu-item href="https://elements.webjet.sk/api/button/" target="_blank" rel="noopener">Button</wje-menu-item>
        </wje-menu>
      </wje-menu-item>
      <wje-menu-item href="https://elements.webjet.sk/api/menu-item/" target="_blank" rel="noopener">MenuItem</wje-menu-item>
    </wje-menu>
  );
}
```
