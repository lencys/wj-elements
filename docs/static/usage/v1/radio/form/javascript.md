```html
<form>
  <wje-radio-group name="reply" label="Reply by" value="email" required>
    <wje-radio value="email">Email</wje-radio>
    <wje-radio value="post">Post</wje-radio>
  </wje-radio-group>
  <wje-textarea name="note" label="Note" required value="Please reply" max-length="80" counter></wje-textarea>
  <wje-button type="reset">Reset</wje-button>
</form>
<style>
  wje-textarea[name="note"] {
    --wje-input-required-symbol: none;
    --wje-input-required-label-symbol: " *";
  }
  wje-radio-group[name="reply"] {
    --wje-radio-size: 32px;
    --wje-radio-border-width: 2px;
    --wje-input-required-label-symbol: " *";
    --wje-radio-group-label-font-size: 20px;
    --wje-radio-group-label-font-weight: 700;
    --wje-radio-group-label-line-height: 28px;
  }
</style>
```
