```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';
function Example() {
  return (
      <wje-accordion>
          <wje-accordion-item color="primary" class="collapsed">
              <span slot="headline">Headline</span>
              <div slot="content">Lorem ipsum dolor sit amet, consectetur adipiscing elit. In bibendum urna quis velit consequat, et malesuada dolor tempus.</div>
          </wje-accordion-item>
          <wje-accordion-item color="complete" class="collapsed">
              <span slot="headline">Headline</span>
              <div slot="content">
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. In bibendum urna quis velit consequat, et malesuada dolor tempus. Aenean luctus facilisis nibh. Cras ac leo tellus. Vivamus sagittis a elit ut imperdiet. Donec fringilla elementum odio. Integer vitae aliquam metus. Curabitur ante nisi, rutrum sit amet nunc quis, dapibus iaculis massa.</p>
              </div>
          </wje-accordion-item>
          <wje-accordion-item color="success" class="collapsed">
              <span slot="headline">Headline</span>
              <div slot="content">Lorem ipsum dolor sit amet, consectetur adipiscing elit. In bibendum urna quis velit consequat, et malesuada dolor tempus.</div>
          </wje-accordion-item>
          <wje-accordion-item color="danger" class="collapsed">
              <span slot="headline">Headline</span>
              <div slot="content">Lorem ipsum dolor sit amet, consectetur adipiscing elit. In bibendum urna quis velit consequat, et malesuada dolor tempus.</div>
          </wje-accordion-item>
          <wje-accordion-item color="warning" class="collapsed">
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
