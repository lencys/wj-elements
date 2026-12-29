```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  const breadcrumbs = [
    { name: 'a', text: 'A' },
    { name: 'b', text: 'B' },
    { name: 'c', text: 'C' },
  ];

  return (
    <>
      <wje-toolbar>
        <wje-breadcrumbs slot="start" max-items="3" items-before-collapse="1" routerlinks>
          <wje-breadcrumb route="" title="Home" aria-label="Home">
            <wje-icon slot="start" name="home"></wje-icon>
            <wje-icon slot="separator" name="minus" size="small" class="custom"></wje-icon>
          </wje-breadcrumb>
          {breadcrumbs.map((breadcrumb) => (
            <wje-breadcrumb key={breadcrumb.name} route={breadcrumb.name}>
              {breadcrumb.text}
              <wje-icon slot="separator" name="minus" size="small" class="custom"></wje-icon>
            </wje-breadcrumb>
          ))}
          <style>{`
            .custom {
              --wje-icon-size: 10px;
            }
          `}</style>
        </wje-breadcrumbs>
        <wje-toolbar-action slot="end">
          <wje-button>Create</wje-button>
          <wje-button>Read</wje-button>
          <wje-button>Update</wje-button>
          <wje-button>Delete</wje-button>
        </wje-toolbar-action>
      </wje-toolbar>
    </>
  );
}
export default Example;
```
