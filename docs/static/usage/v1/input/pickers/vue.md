```html
<template>
  <wje-input ref="iconInput" variant="standard" label="Input with icon picker" class="example-icon" clearable>
    <wje-dropdown slot="start" class="example-picker-dropdown" placement="bottom-start" offset="5" collapsible portaled>
      <div slot="trigger" class="picker-trigger picker-trigger-icon">
        <wje-icon name="globe"></wje-icon>
      </div>
      <wje-icon-picker icon="globe"></wje-icon-picker>
    </wje-dropdown>
  </wje-input>

  <wje-input ref="colorInput" variant="standard" label="Input with color picker" class="example-color" clearable>
    <wje-dropdown slot="start" class="example-picker-dropdown" placement="bottom-start" offset="5" collapsible portaled>
      <div slot="trigger" class="picker-trigger picker-trigger-color"></div>
      <wje-color-picker color="#00b4d8"></wje-color-picker>
    </wje-dropdown>
  </wje-input>
</template>

<script lang="ts">
  import { Input, IconPicker, ColorPicker } from '@elements/vue';
  import { defineComponent } from 'vue';

  export default defineComponent({
    components: { Input, IconPicker, ColorPicker },
    mounted() {
      const iconInput = this.$refs.iconInput as any;
      const colorInput = this.$refs.colorInput as any;
      const setIconTrigger = (name: string, filled = false) => {
        const trigger = iconInput?.querySelector('.picker-trigger-icon');
        if (!trigger) return;

        trigger.innerHTML = '';

        const icon = document.createElement('wje-icon');
        icon.setAttribute('name', name);
        if (filled) icon.setAttribute('filled', '');

        trigger.append(icon);
      };

      const setColorTrigger = (color: string) => {
        const trigger = colorInput?.querySelector('.picker-trigger-color');
        if (!trigger) return;

        trigger.style.backgroundColor = color;
      };

      iconInput
        ?.querySelector('wje-icon-picker')
        ?.addEventListener('wje-icon-picker:select', (event: Event) => {
          const customEvent = event as CustomEvent<{ name: string }>;
          iconInput.value = customEvent.detail.name;
          setIconTrigger(customEvent.detail.name, iconInput?.querySelector('wje-icon-picker')?.getAttribute('type') === 'filled');
        });

      colorInput
        ?.querySelector('wje-color-picker')
        ?.addEventListener('wje-color-picker:select', (event: Event) => {
          const customEvent = event as CustomEvent<{ value: { hex8: string } }>;
          colorInput.value = customEvent.detail.value.hex8;
          setColorTrigger(customEvent.detail.value.hex8);
        });
    },
  });
</script>

<style scoped>
  .example-icon,
  .example-color {
    --wje-input-slot-padding-inline: 0.25rem !important;
  }

  .example-picker-dropdown {
    display: flex;
    align-items: center;
  }

  .picker-trigger {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.25rem;
    height: 1.25rem;
  }

  .picker-trigger-icon {
    color: var(--wje-color);
  }

  .picker-trigger-color {
    border-radius: 50%;
    border: 1px solid var(--wje-border-color);
    background: #00b4d8;
  }
</style>
```
