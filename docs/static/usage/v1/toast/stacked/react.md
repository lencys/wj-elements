```tsx
import React, { useRef } from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

type StackPosition = 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end';
type ToastMode = 'stacked' | 'default';
type ToastColor = 'primary' | 'complete' | 'success' | 'warning' | 'danger' | 'info' | 'contrast';

function Example() {
  const countRef = useRef(0);
  const modeRef = useRef<any>(null);
  const positionRef = useRef<any>(null);
  const colorRef = useRef<any>(null);

  const notify = (stackPosition: StackPosition, color: ToastColor, stacked: boolean) => {
    const toast = Object.assign(document.createElement('wje-toast'), {
      headline: 'Notification',
      color,
      countdown: true,
      closable: true,
      duration: 30000,
      innerHTML: `Notify body ${countRef.current++}`,
      stacked,
      stackDepth: 3,
      stackPosition,
    });

    toast.start();
  };

  return (
    <>
      <div style={{ display: 'grid', gap: '0.75rem', width: 'min(100%, 56rem)' }}>
        <div
          style={{
            display: 'grid',
            gap: '0.75rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(12rem, 1fr))',
            alignItems: 'end',
          }}
        >
          <wje-select ref={modeRef} label="Mode" variant="standard" max-options="1" value="stacked">
            <wje-option value="stacked" selected>Stacked</wje-option>
            <wje-option value="default">Default</wje-option>
          </wje-select>

          <wje-select ref={positionRef} label="Position" variant="standard" max-options="1" value="top-center">
            <wje-option value="top-start">Top left</wje-option>
            <wje-option value="top-center" selected>Top center</wje-option>
            <wje-option value="top-end">Top right</wje-option>
            <wje-option value="bottom-start">Bottom left</wje-option>
            <wje-option value="bottom-center">Bottom center</wje-option>
            <wje-option value="bottom-end">Bottom right</wje-option>
          </wje-select>

          <wje-select ref={colorRef} label="Color" variant="standard" max-options="1" value="primary">
            <wje-option value="primary" selected>Primary</wje-option>
            <wje-option value="complete">Complete</wje-option>
            <wje-option value="success">Success</wje-option>
            <wje-option value="warning">Warning</wje-option>
            <wje-option value="danger">Danger</wje-option>
            <wje-option value="info">Info</wje-option>
            <wje-option value="contrast">Contrast</wje-option>
          </wje-select>
        </div>

        <div>
          <wje-button
            color="primary"
            onClick={() => {
              const stackPosition = (positionRef.current?.value?.[0] || 'top-center') as StackPosition;
              const color = (colorRef.current?.value?.[0] || 'primary') as ToastColor;
              const mode = (modeRef.current?.value?.[0] || 'stacked') as ToastMode;

              notify(stackPosition, color, mode === 'stacked');
            }}
          >
            Show configured toast
          </wje-button>
        </div>
      </div>

      <style>{`
        .wje-toast-stack[data-position$='center'] {
          --wje-toast-stack-width: 380px;
        }
      `}</style>
    </>
  );
}

export default Example;
```
