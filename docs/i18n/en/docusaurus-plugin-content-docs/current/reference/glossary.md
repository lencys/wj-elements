---
title: Glossary of terms
---

<a id="scoped" />

### Scoped

Scoped encapsulation means that component styles are bound to a specific component and do not leak out to the rest of the application.
When overriding such styles, you often need higher [specificity selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity) or publicly exposed CSS variables.

<a id="shadow" />

### Shadow

[Shadow DOM](https://developers.google.com/web/fundamentals/web-components/shadowdom) is a native browser mechanism for encapsulating DOM and component styles.
It protects the internal structure of the component from surrounding styles.
To externally customize the internal shadow parts of a shadow component, use [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_variables) or [CSS Shadow Parts](https://developer.mozilla.org/en-US/docs/Web/CSS/::part).
