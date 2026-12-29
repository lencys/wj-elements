```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <>
      <div className="mobile-sheet-demo">
        <div className="mobile-sheet-panel">
          <p className="mobile-sheet-eyebrow">Responsive dropdown</p>
          <h3>Reservation actions</h3>
          <p>Below 768 px the dropdown switches to a bottom sheet. The backdrop and panel are tuned with CSS.</p>
        </div>

        <wje-dropdown className="mobile-sheet-dropdown" placement="bottom-start" offset="8" mobile-presentation="bottom-sheet" mobile-break-point="768">
          <wje-button className="mobile-sheet-trigger" slot="trigger" stop-propagation="true" caret>Open actions</wje-button>
          <wje-menu variant="context" className="mobile-sheet-menu">
            <div className="mobile-sheet-menu-header">
              <p className="mobile-sheet-eyebrow">Reservation #4821</p>
              <h4>Choose the next step</h4>
              <p>On desktop the menu stays anchored to the trigger; on mobile it slides up from the bottom.</p>
            </div>

            <wje-divider style={{ '--wje-divider-spacing': '0' } as React.CSSProperties}></wje-divider>

            <wje-menu-item>
              <wje-icon name="check" slot="start"></wje-icon>
              <wje-label>Confirm reservation</wje-label>
            </wje-menu-item>
            <wje-menu-item>
              <wje-icon name="download" slot="start"></wje-icon>
              <wje-label>Download voucher</wje-label>
            </wje-menu-item>
            <wje-menu-item>
              <wje-icon name="trash" slot="start"></wje-icon>
              <wje-label>Cancel reservation</wje-label>
            </wje-menu-item>
          </wje-menu>
        </wje-dropdown>
      </div>

      <style>{`
        .mobile-sheet-demo {
          min-height: 100vh;
          padding: 1rem;
          display: grid;
          align-content: space-between;
          gap: 1rem;
          background:
            radial-gradient(circle at top, rgba(85, 144, 255, 0.24), transparent 42%),
            linear-gradient(180deg, #f8fbff 0%, #eef3fb 100%);
        }

        .mobile-sheet-panel {
          padding: 1.25rem;
          border-radius: 1.25rem;
          background: rgba(255, 255, 255, 0.88);
          box-shadow: 0 1.25rem 2.5rem rgba(36, 61, 92, 0.12);
          color: #17324d;
        }

        .mobile-sheet-eyebrow {
          margin: 0 0 0.5rem;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #2f6fed;
        }

        .mobile-sheet-panel h3,
        .mobile-sheet-menu-header h4 {
          margin: 0 0 0.5rem;
        }

        .mobile-sheet-panel p:last-child,
        .mobile-sheet-menu-header p:last-child {
          margin: 0;
          line-height: 1.5;
          color: #4c6685;
        }

        .mobile-sheet-dropdown {
          display: block;
          --wje-popup-backdrop-background: rgb(10, 22, 39);
          --wje-popup-backdrop-opacity: 0.58;
          --wje-popup-mobile-background: linear-gradient(180deg, #ffffff 0%, #f5f8ff 100%);
          --wje-popup-mobile-border-radius: 1.5rem 1.5rem 0 0;
          --wje-popup-mobile-box-shadow: 0 -1.5rem 3rem rgba(15, 28, 48, 0.24);
          --wje-popup-mobile-max-height: min(78vh, 34rem);
        }

        .mobile-sheet-trigger {
          display: block;
          width: 100%;
        }

        .mobile-sheet-menu {
          padding: 0.25rem 0 0.75rem;
        }

        .mobile-sheet-menu-header {
          padding: 1.25rem 1.25rem 0.75rem;
          color: #17324d;
        }

        body.dark .mobile-sheet-demo {
          background:
            radial-gradient(circle at top, rgba(64, 116, 227, 0.22), transparent 42%),
            linear-gradient(180deg, #121b2b 0%, #0b1220 100%);
        }

        body.dark .mobile-sheet-panel {
          background: rgba(16, 24, 38, 0.9);
          box-shadow: 0 1.25rem 2.5rem rgba(0, 0, 0, 0.28);
          color: #eef4ff;
        }

        body.dark .mobile-sheet-panel p:last-child,
        body.dark .mobile-sheet-menu-header p:last-child,
        body.dark .mobile-sheet-menu-header {
          color: #b8c7dc;
        }

        body.dark .mobile-sheet-dropdown {
          --wje-popup-backdrop-background: rgb(4, 10, 20);
          --wje-popup-backdrop-opacity: 0.72;
          --wje-popup-mobile-background: linear-gradient(180deg, #172133 0%, #0f1727 100%);
        }
      `}</style>
    </>
  );
}

export default Example;
```
