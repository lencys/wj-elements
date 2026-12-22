```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

export default function Example() {
  return (
    <wje-select variant="standard" label="Appointment" placeholder="Choose a day" clearable
                style={{ '--wje-select-font-size': '19px', '--wje-select-height': '48px' } as React.CSSProperties}>
      <wje-icon slot="status-icon" name="calendar" aria-hidden="true"></wje-icon>
      <wje-option value="mon">Monday</wje-option>
      <wje-option value="wed">Wednesday</wje-option>
      <wje-option value="fri">Friday</wje-option>
    </wje-select>
  );
}
```
