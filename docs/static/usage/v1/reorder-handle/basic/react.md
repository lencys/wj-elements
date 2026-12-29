```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <wje-menu active>                   
        <wje-menu-item>
            <wje-reorder-handle dropzone="wje-menu" slot="start" locked>
                <wje-icon name="arrows-move"></wje-icon>
            </wje-reorder-handle>
            Item 1 (locked)
        </wje-menu-item>
        <wje-menu-item>
            <wje-reorder-handle dropzone="wje-menu" slot="start">
                <wje-icon name="arrows-move"></wje-icon>
            </wje-reorder-handle>
            Item 2
        </wje-menu-item>
        <wje-menu-item>
            <wje-reorder-handle dropzone="wje-menu" slot="start" disabled>
                <wje-icon name="arrows-move"></wje-icon>
            </wje-reorder-handle>
            Item 3 (disabled)
        </wje-menu-item>
        <wje-menu-item>
            <wje-reorder-handle dropzone="wje-menu" slot="start" locked>
                <wje-icon name="arrows-move"></wje-icon>
            </wje-reorder-handle>
            Item 4
        </wje-menu-item>
        <wje-menu-item>
            <wje-reorder-handle dropzone="wje-menu" slot="start">
                <wje-icon name="arrows-move"></wje-icon>
            </wje-reorder-handle>
            Item 5
        </wje-menu-item>
        <wje-menu-item>
            <wje-reorder-handle dropzone="wje-menu" slot="start">
                <wje-icon name="arrows-move"></wje-icon>
            </wje-reorder-handle>
            Item 6
        </wje-menu-item>
    </wje-menu>
  );
}
export default Example;
```
