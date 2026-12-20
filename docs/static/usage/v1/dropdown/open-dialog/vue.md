```html
<template>
  <wje-dropdown id="nested-dialog-dropdown" label="Outer dropdown" placement="bottom-start" offset="5">
    <wje-button size="large" slot="trigger" stop-propagation="true" caret>Open outer dropdown</wje-button>

    <div style="display: grid; gap: 1rem; min-width: 20rem;">
      <p style="margin: 0;">1. Open this dropdown.</p>
      <wje-button dialog="open-nested-dialog" color="primary">2. Open dialog</wje-button>

      <wje-dialog trigger="open-nested-dialog" headline="Nested dropdown in dialog">
        <div style="display: grid; gap: 1rem;">
          <p style="margin: 0;">
            3. Open inner dropdown. 4. Click menu item and verify the outer dropdown stays open.
          </p>

          <wje-dropdown id="nested-inner-dropdown" placement="bottom-start" offset="5" collapsible>
            <wje-button slot="trigger" caret>Open inner dropdown</wje-button>
            <wje-menu variant="context">
              <wje-menu-item>
                <wje-label>Inner menu item 1</wje-label>
              </wje-menu-item>
              <wje-menu-item>
                <wje-label>Inner menu item 2</wje-label>
              </wje-menu-item>
            </wje-menu>
          </wje-dropdown>
        </div>

        <div slot="footer">
          <wje-button class="close">Close</wje-button>
        </div>
      </wje-dialog>
    </div>
  </wje-dropdown>
</template>

<script lang="ts">
  import { Dropdown, Dialog, Button, Menu, MenuItem, Label } from '@elements/vue';
  import { defineComponent } from 'vue';

  export default defineComponent({
    components: { Dropdown, Dialog, Button, Menu, MenuItem, Label },
  });
</script>
```
