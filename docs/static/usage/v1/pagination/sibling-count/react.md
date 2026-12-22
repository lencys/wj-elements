```tsx
import React, { useEffect, useState } from 'react';

export default function Example() {
  const [count, setCount] = useState(2);
  useEffect(() => {
    const narrow = window.matchMedia('(max-width: 729px)');
    const update = () => setCount(narrow.matches ? 1 : 2);
    update();
    narrow.addEventListener('change', update);
    return () => narrow.removeEventListener('change', update);
  }, []);

  return (
    <wje-pagination id="results" total-items="120" page-size="10" page="5" sibling-count={count}>
      <wje-icon slot="previous-icon" name="arrow-left"></wje-icon>
      <wje-icon slot="next-icon" name="arrow-right"></wje-icon>
    </wje-pagination>
  );
}
```
