```html
<script type="module">
  import WJElement from '/wje-elementy/wje-element.js';

  class DemoSkeletonAuthoringCard extends WJElement {
    static get cssStyleSheet() {
      return `
        :host {
          display: block;
          width: min(100%, 26rem);
        }

        .copy {
          margin: 0;
          color: var(--wje-color);
          line-height: 1.6;
        }

        .profile-skeleton {
          display: grid;
          gap: 0.75rem;
          padding: 1rem;
          border: 1px solid var(--wje-border-color);
          border-radius: var(--wje-border-radius-x-large);
          background: var(--wje-background);
        }

        .profile-skeleton__header {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 0.75rem;
          align-items: center;
        }

        .profile-skeleton__content {
          display: grid;
          gap: 0.55rem;
        }

        .profile-skeleton__avatar,
        .profile-skeleton__line {
          position: relative;
          overflow: hidden;
          background: rgba(148, 163, 184, 0.22);
        }

        .profile-skeleton__avatar::after,
        .profile-skeleton__line::after {
          content: '';
          position: absolute;
          inset: 0;
          transform: translateX(-100%);
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.75), transparent);
          animation: skeleton-shimmer 1.8s ease-in-out infinite;
        }

        .profile-skeleton__avatar {
          width: 3rem;
          height: 3rem;
          border-radius: 999px;
        }

        .profile-skeleton__line {
          height: 0.75rem;
          border-radius: 999px;
        }

        .profile-skeleton__line--title {
          width: 68%;
          height: 0.95rem;
        }

        @keyframes skeleton-shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `;
    }

    setupAttributes() {
      this.isShadowRoot = 'open';
    }

    async draw(context, store, params) {
      await new Promise((resolve) => setTimeout(resolve, 900));

      return `
        <wje-card>
          <wje-card-header>
            <wje-card-title>Autorský skeleton</wje-card-title>
          </wje-card-header>
          <wje-card-content>
            <p>Placeholder dodal priamo hook renderSkeleton().</p>
          </wje-card-content>
        </wje-card>
      `;
    }

    renderSkeleton() {
      return `
        <div class="profile-skeleton">
          <div class="profile-skeleton__header">
            <div class="profile-skeleton__avatar"></div>
            <div class="profile-skeleton__content">
              <div class="profile-skeleton__line profile-skeleton__line--title"></div>
              <div class="profile-skeleton__line"></div>
            </div>
          </div>
        </div>
      `;
    }
  }

  customElements.define('demo-skeleton-authoring-card', DemoSkeletonAuthoringCard);
</script>

<demo-skeleton-authoring-card skeleton></demo-skeleton-authoring-card>
```
