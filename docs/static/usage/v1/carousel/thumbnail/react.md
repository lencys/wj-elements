```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';

function Example() {
  return (
    <wje-carousel thumbnails loop navigation>
      <wje-carousel-item>
        <wje-img src="https://picsum.photos/500/375?i=1"></wje-img>
      </wje-carousel-item>
      <wje-carousel-item>
        <wje-img src="https://picsum.photos/500/375?i=2"></wje-img>
      </wje-carousel-item>
      <wje-carousel-item>
        <wje-img src="https://picsum.photos/500/375?i=3"></wje-img>
      </wje-carousel-item>
      <wje-carousel-item>
        <wje-img src="https://picsum.photos/500/375?i=4"></wje-img>
      </wje-carousel-item>
    </wje-carousel>
  );
}
export default Example;
```
