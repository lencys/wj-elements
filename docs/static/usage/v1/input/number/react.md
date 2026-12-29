```tsx
import React, { useEffect, useRef, useState } from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  const clearableRef = useRef<any>(null);
  const plainRef = useRef<any>(null);
  const [clearableValue, setClearableValue] = useState('12.50');
  const [plainValue, setPlainValue] = useState('99.95');

  useEffect(() => {
    const bindValue = (input: any, setValue: (value: string) => void) => {
      const update = (event: Event) => {
        const customEvent = event as CustomEvent<{ value?: string }>;
        setValue(customEvent.detail?.value ?? input.value ?? '');
      };

      input?.addEventListener('wje-input:input', update);
      input?.addEventListener('wje-input:clear', update);

      return () => {
        input?.removeEventListener('wje-input:input', update);
        input?.removeEventListener('wje-input:clear', update);
      };
    };

    const unbindClearable = bindValue(clearableRef.current, setClearableValue);
    const unbindPlain = bindValue(plainRef.current, setPlainValue);

    return () => {
      unbindClearable();
      unbindPlain();
    };
  }, []);

  return (
    <div className="number-example">
      <div className="number-example__inputs">
        <wje-input
          ref={clearableRef}
          variant="standard"
          label="Decimal number (clearable)"
          type="number"
          inputMode="decimal"
          min="0"
          max="1000"
          step="0.01"
          value="12.50"
          clearable
        >
          <span slot="end">&euro;</span>
        </wje-input>

        <wje-input
          ref={plainRef}
          variant="standard"
          label="Decimal number"
          type="number"
          inputMode="decimal"
          min="0"
          max="1000"
          step="0.01"
          value="99.95"
        >
          <span slot="end">&euro;</span>
        </wje-input>
      </div>

      <div className="number-example__preview">
        Clearable value: <output>{clearableValue}</output>
        <br />
        Without clearable: <output>{plainValue}</output>
      </div>

      <style>{`
        .number-example {
          display: block;
          width: min(440px, calc(100% - 2rem));
          margin: auto;
        }

        .number-example__inputs {
          display: grid;
          gap: 0.75rem;
        }

        .number-example__preview {
          margin-top: 0.5rem;
          color: var(--wje-color-medium);
          font-size: 14px;
        }
      `}</style>
    </div>
  );
}

export default Example;
```
