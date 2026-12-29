```tsx
import React, { useEffect, useRef } from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  const iconInputRef = useRef<any>(null);
  const colorInputRef = useRef<any>(null);

  useEffect(() => {
    const iconInput = iconInputRef.current as any;
    const colorInput = colorInputRef.current as any;
    const iconPicker = iconInput?.querySelector('wje-icon-picker');
    const colorPicker = colorInput?.querySelector('wje-color-picker');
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

    const handleIconSelect = (event: Event) => {
      const customEvent = event as CustomEvent<{ name: string }>;
      if (iconInput) {
        iconInput.value = customEvent.detail.name;
        setIconTrigger(customEvent.detail.name, iconPicker?.getAttribute('type') === 'filled');
      }
    };

    const handleColorSelect = (event: Event) => {
      const customEvent = event as CustomEvent<{ value: { hex8: string } }>;
      if (colorInput) {
        colorInput.value = customEvent.detail.value.hex8;
        setColorTrigger(customEvent.detail.value.hex8);
      }
    };

    iconPicker?.addEventListener('wje-icon-picker:select', handleIconSelect);
    colorPicker?.addEventListener('wje-color-picker:select', handleColorSelect);

    return () => {
      iconPicker?.removeEventListener('wje-icon-picker:select', handleIconSelect);
      colorPicker?.removeEventListener('wje-color-picker:select', handleColorSelect);
    };
  }, []);

  return (
    <>
      <wje-input ref={iconInputRef} variant="standard" label="Input with icon picker" className="example-icon" clearable>
        <wje-dropdown slot="start" className="example-picker-dropdown" placement="bottom-start" offset="5" collapsible portaled>
          <div slot="trigger" className="picker-trigger picker-trigger-icon">
            <wje-icon name="globe"></wje-icon>
          </div>
          <wje-icon-picker icon="globe"></wje-icon-picker>
        </wje-dropdown>
      </wje-input>

      <wje-input ref={colorInputRef} variant="standard" label="Input with color picker" className="example-color" clearable>
        <wje-dropdown slot="start" className="example-picker-dropdown" placement="bottom-start" offset="5" collapsible portaled>
          <div slot="trigger" className="picker-trigger picker-trigger-color"></div>
          <wje-color-picker color="#00b4d8"></wje-color-picker>
        </wje-dropdown>
      </wje-input>

      <style>{`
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
      `}</style>
    </>
  );
}

export default Example;
```
