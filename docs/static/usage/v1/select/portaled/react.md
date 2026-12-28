```tsx
import React, { useEffect, useRef } from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  const select = useRef<HTMLElement & { clearSelections(): void }>(null);
  const footer = useRef<HTMLElement>(null);

  useEffect(() => {
    const button = footer.current;
    const clear = () => select.current?.clearSelections();
    button?.addEventListener('wje-button:click', clear);
    return () => button?.removeEventListener('wje-button:click', clear);
  }, []);

  return (
    <>
      <wje-select ref={select} portaled label="Portaled select" placeholder="Select option" variant="standard" max-height="200px" find>
        <wje-option value="option-1" selected>Option 1</wje-option>
        <wje-option value="option-2">Option 2</wje-option>
        <wje-option value="option-3">Option 3</wje-option>
        <wje-option value="option-4">Option 4</wje-option>
        <wje-option value="option-5">Option 5</wje-option>
        <wje-button ref={footer} slot="footer" size="small">Clear selection</wje-button>
      </wje-select>

      <wje-select portaled label="Portaled options" placeholder="Select option from API" variant="standard" max-height="200px" find clearable>
        <wje-options url="/api/options" item-value="value" item-text="text" option-array-path="data"></wje-options>
      </wje-select>

      <wje-button dialog="cv-templates">Choose template</wje-button>
      <wje-dialog trigger="cv-templates" headline="New CV">
        <wje-select portaled="dialog" lazy find clearable label="Template" placeholder="Choose a template" variant="standard" max-height="120px">
          <wje-options lazy url="/api/templates" search-to-query-params lazy-load-size="8" option-array-path="data"></wje-options>
        </wje-select>
      </wje-dialog>
    </>
  );
}

export default Example;
```
