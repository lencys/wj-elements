```html
<div class="number-example">
  <div class="number-example__inputs">
    <wje-input
      data-output=".number-example__clearable-output"
      variant="standard"
      label="Decimal number (clearable)"
      type="number"
      inputmode="decimal"
      min="0"
      max="1000"
      step="0.01"
      value="12.50"
      clearable
    >
      <span slot="end">&euro;</span>
    </wje-input>

    <wje-input
      data-output=".number-example__plain-output"
      variant="standard"
      label="Decimal number"
      type="number"
      inputmode="decimal"
      min="0"
      max="1000"
      step="0.01"
      value="99.95"
    >
      <span slot="end">&euro;</span>
    </wje-input>
  </div>

  <div class="number-example__preview">
    Clearable value: <output class="number-example__clearable-output">12.50</output><br />
    Without clearable: <output class="number-example__plain-output">99.95</output>
  </div>
</div>

<style>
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
</style>

<script type="module">
  document.querySelectorAll('.number-example wje-input[data-output]').forEach((input) => {
    const output = document.querySelector(input.dataset.output);
    const update = (event) => {
      if (output) output.textContent = event.detail?.value ?? input.value ?? '';
    };

    input.addEventListener('wje-input:input', update);
    input.addEventListener('wje-input:clear', update);
  });
</script>
```
