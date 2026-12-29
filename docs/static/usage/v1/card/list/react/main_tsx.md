```tsx
import React from 'react';
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';
import './main.css';

export default function Example() {
  return (
    <wje-card>
      <wje-card-header>
        <wje-card-subtitle>Subtitle</wje-card-subtitle>
        <wje-card-title>Title</wje-card-title>
      </wje-card-header>
      <wje-card-content>
        <wje-list>
          <wje-item>
            <wje-thumbnail slot="start">
              <img alt="Silhouette of mountains" src="/img/demos/thumbnail.svg" />
            </wje-thumbnail>
            <wje-label>Item</wje-label>
          </wje-item>

          <wje-item>
            <wje-thumbnail slot="start">
              <img alt="Silhouette of mountains" src="/img/demos/thumbnail.svg" />
            </wje-thumbnail>
            <wje-label>Item</wje-label>
          </wje-item>

          <wje-item>
            <wje-thumbnail slot="start">
              <img alt="Silhouette of mountains" src="/img/demos/thumbnail.svg" />
            </wje-thumbnail>
            <wje-label>Item</wje-label>
          </wje-item>

          <wje-item lines="none">
            <wje-thumbnail slot="start">
              <img alt="Silhouette of mountains" src="/img/demos/thumbnail.svg" />
            </wje-thumbnail>
            <wje-label>Item</wje-label>
          </wje-item>
        </wje-list>
      </wje-card-content>
    </wje-card>
  );
}
```
