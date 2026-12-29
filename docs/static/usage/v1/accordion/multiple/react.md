```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';
function Example() {
  return (
      <wje-accordion multiple index="2">
          <wje-accordion-item color="info" class="collapsed">
              <span slot="headline">Headline</span>
              <div slot="content">Lorem ipsum dolor sit amet, consectetur adipiscing elit. In bibendum urna quis velit consequat, et malesuada dolor tempus.</div>
          </wje-accordion-item>
          <wje-accordion-item color="info" class="collapsed">
              <span slot="headline">Headline</span>
              <div slot="content">Lorem ipsum dolor sit amet, consectetur adipiscing elit. In bibendum urna quis velit consequat, et malesuada dolor tempus.</div>
          </wje-accordion-item>
          <wje-accordion-item color="info" class="collapsed">
              <span slot="headline">Headline</span>
              <div slot="content">Lorem ipsum dolor sit amet, consectetur adipiscing elit. In bibendum urna quis velit consequat, et malesuada dolor tempus.</div>
          </wje-accordion-item>
      </wje-accordion>
  );
}
export default Example;
```
