```html
<wje-router>
  <wje-route name="home" path="/" component="team-home"></wje-route>
  <wje-route name="member" path="/team/:id" component="team-member"></wje-route>
</wje-router>

<nav aria-label="Team navigation">
  <ul>
    <li><wje-router-link route="home"><a>Team</a></wje-router-link></li>
    <li><wje-router-link route="member" param-id="42"><a>Member profile</a></wje-router-link></li>
  </ul>
</nav>
<wje-router-outlet animation="fade" aria-live="polite"></wje-router-outlet>

<script>
  customElements.define('team-home', class extends HTMLElement {
    /** Display the team overview when the home route opens. */
    connectedCallback() {
      this.textContent = 'Design team';
    }
  });

  customElements.define('team-member', class extends HTMLElement {
    /** Read the member ID from the active route. */
    connectedCallback() {
      this.textContent = 'Member ID ' + this.$route.params.id;
    }
  });
</script>
```
