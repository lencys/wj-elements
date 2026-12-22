```html
<wje-pagination id="results" total-items="120" page-size="10" page="5" sibling-count="2">
  <wje-icon slot="previous-icon" name="arrow-left"></wje-icon>
  <wje-icon slot="next-icon" name="arrow-right"></wje-icon>
</wje-pagination>

<script type="module">
  const pager = document.querySelector('#results');
  const narrow = window.matchMedia('(max-width: 729px)');
  const update = () => {
    pager.siblingCount = narrow.matches ? 1 : 2;
  };
  update();
  narrow.addEventListener('change', update);
</script>
```
