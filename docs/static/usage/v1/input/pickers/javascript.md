```html
<wje-input id="icon-picker-input" variant="standard" label="Input with icon picker" class="example-icon" clearable>
  <wje-dropdown slot="start" class="example-picker-dropdown" placement="bottom-start" offset="5" collapsible portaled>
    <div slot="trigger" class="picker-trigger picker-trigger-icon">
      <wje-icon name="globe"></wje-icon>
    </div>
    <wje-icon-picker icon="globe"></wje-icon-picker>
  </wje-dropdown>
</wje-input>

<wje-input id="color-picker-input" variant="standard" label="Input with color picker" class="example-color" clearable>
  <wje-dropdown slot="start" class="example-picker-dropdown" placement="bottom-start" offset="5" collapsible portaled>
    <div slot="trigger" class="picker-trigger picker-trigger-color"></div>
    <wje-color-picker color="#00b4d8"></wje-color-picker>
  </wje-dropdown>
</wje-input>

<style>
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

<script type="module">
  const iconInput = document.querySelector('#icon-picker-input');
  const colorInput = document.querySelector('#color-picker-input');
  const iconPicker = iconInput?.querySelector('wje-icon-picker');
  const colorPicker = colorInput?.querySelector('wje-color-picker');
  const setIconTrigger = (input, name, filled = false) => {
    const trigger = input?.querySelector('.picker-trigger-icon');
    if (!trigger) return;

    trigger.innerHTML = '';

    const icon = document.createElement('wje-icon');
    icon.setAttribute('name', name);
    if (filled) icon.setAttribute('filled', '');

    trigger.append(icon);
  };

  const setColorTrigger = (input, color) => {
    const trigger = input?.querySelector('.picker-trigger-color');
    if (!trigger) return;

    trigger.style.backgroundColor = color;
  };

  iconPicker?.addEventListener('wje-icon-picker:select', (event) => {
    iconInput.value = event.detail.name;
    setIconTrigger(iconInput, event.detail.name, iconPicker.getAttribute('type') === 'filled');
  });

  colorPicker?.addEventListener('wje-color-picker:select', (event) => {
    colorInput.value = event.detail.value.hex8;
    setColorTrigger(colorInput, event.detail.value.hex8);
  });
</script>
```
