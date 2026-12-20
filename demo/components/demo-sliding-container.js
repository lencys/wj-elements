import WJElement from '../../dist/wje-element.js';
import CodeSnippet from '../assets/js/code-snippet-builder.js';

const template = document.createElement('template');

template.innerHTML = /*html */ `
    <style>
      .sliding-container-demo {
        box-sizing: border-box;
        width: calc(100% - 2rem);
        max-width: 1120px;
        min-width: 0;

        > * {
          max-width: 100%;
          min-width: 0;
        }
      }

      .expanded-demo-description {
        max-width: 46rem;
        margin: -.25rem 0 1rem;
        color: var(--wje-color-contrast-8, #667085);
        line-height: 1.55;
      }

      .expanded-playground {
        overflow: visible;
        padding: 0;
        border: 0;

        > .content {
          width: 100%;
          min-width: 0;
          margin: 0;
        }

        .expanded-direction-demo {
          width: 100%;
          min-width: 0;
        }

        .control-container {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1rem;
          margin-bottom: 1rem;
          padding: 1rem;
          border: 1px solid var(--wje-border-color);
          border-radius: 16px;
          background: var(--wje-background-secondary, #f7f8fa);

          .control-container-heading {
            display: flex;
            grid-column: 1 / -1;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;

            h3,
            p {
              margin: 0;
            }

            h3 {
              font-size: 1rem;
            }

            p {
              color: var(--wje-color-contrast-8, #667085);
              font-size: .78rem;
            }
          }

          wje-select,
          wje-input {
            width: 100%;
          }

          .control-container-options {
            display: flex;
            grid-column: 1 / -1;
            align-items: center;
            flex-wrap: wrap;
            gap: 1.5rem;
          }
        }
      }

      .expanded-sliding-stage {
        position: relative;
        box-sizing: border-box;
        display: flex;
        width: 100%;
        height: 620px;
        min-height: 620px;
        overflow: visible;
        scroll-margin-top: 5rem;
        border: 1px solid var(--wje-border-color);
        border-radius: 20px;
        background: var(--wje-background);
      }

      .expanded-workspace-canvas {
        position: relative;
        box-sizing: border-box;
        display: flex;
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        flex-direction: column;
        border-radius: 20px;
        background:
          radial-gradient(circle at 15% 15%, rgba(121, 93, 233, .13), transparent 34%),
          linear-gradient(145deg, var(--wje-background) 0%, var(--wje-background-secondary, #f5f6fa) 100%);
      }

      .expanded-workspace-bar {
        display: flex;
        min-height: 64px;
        align-items: center;
        gap: .75rem;
        padding: 0 1.25rem;
        border-bottom: 1px solid var(--wje-border-color);
        background: color-mix(in srgb, var(--wje-background) 88%, transparent);
        backdrop-filter: blur(16px);
      }

      .expanded-workspace-dots {
        display: flex;
        gap: .35rem;
      }

      .expanded-workspace-dots span {
        width: .55rem;
        height: .55rem;
        border-radius: 50%;
        background: var(--wje-border-color);
      }

      .expanded-workspace-dots span:first-child {
        background: #ff6b6b;
      }

      .expanded-workspace-dots span:nth-child(2) {
        background: #f4bf4f;
      }

      .expanded-workspace-dots span:last-child {
        background: #55c875;
      }

      .expanded-workspace-path {
        overflow: hidden;
        color: var(--wje-color-contrast-8, #667085);
        font-size: .8rem;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .expanded-workspace-avatar {
        display: grid;
        width: 2rem;
        height: 2rem;
        margin-left: auto;
        place-items: center;
        border-radius: 50%;
        color: #fff;
        font-size: .7rem;
        font-weight: 700;
        background: linear-gradient(135deg, #8b6df2, #6547d7);
      }

      .expanded-workspace-content {
        display: flex;
        flex: 1;
        align-items: center;
        justify-content: center;
        padding: clamp(1.5rem, 5vw, 4rem);
      }

      .expanded-workspace-card {
        width: min(100%, 34rem);
        padding: clamp(1.5rem, 4vw, 3rem);
        border: 1px solid color-mix(in srgb, var(--wje-border-color) 76%, transparent);
        border-radius: 24px;
        background: color-mix(in srgb, var(--wje-background) 92%, transparent);
        backdrop-filter: blur(14px);
      }

      .expanded-workspace-eyebrow {
        display: inline-flex;
        align-items: center;
        gap: .4rem;
        margin-bottom: 1rem;
        padding: .35rem .65rem;
        border-radius: 999px;
        color: #6946df;
        font-size: .72rem;
        font-weight: 700;
        letter-spacing: .04em;
        text-transform: uppercase;
        background: rgba(121, 93, 233, .12);
      }

      .expanded-workspace-card h3 {
        margin: 0 0 .75rem;
        font-size: clamp(1.45rem, 3vw, 2.15rem);
        line-height: 1.15;
      }

      .expanded-workspace-card p {
        max-width: 28rem;
        margin: 0 0 1.5rem;
        color: var(--wje-color-contrast-8, #667085);
        line-height: 1.6;
      }

      .expanded-workspace-features {
        display: flex;
        flex-wrap: wrap;
        gap: .5rem;
        margin-top: 1.25rem;
      }

      .expanded-workspace-features span {
        padding: .4rem .7rem;
        border: 1px solid var(--wje-border-color);
        border-radius: 999px;
        color: var(--wje-color-contrast-8, #667085);
        font-size: .75rem;
        background: var(--wje-background);
      }

      .expanded-sliding-stage wje-sliding-container {
        flex: 0 0 auto;
        height: 100%;
        --wje-sliding-container-background: var(--wje-background);
        --wje-sliding-container-expanded-background: #343640;
      }

      .expanded-sliding-stage wje-sliding-container[direction="right"] {
        order: -1;
      }

      .expanded-sliding-stage wje-sliding-container[direction="left"] {
        order: 1;
      }

      .expanded-sliding-stage wje-sliding-container::part(sliding-container) {
        box-sizing: border-box;
        background: var(--wje-background);
      }

      .expanded-sliding-stage wje-sliding-container[direction="right"]:not(.expanded)::part(sliding-container) {
        border-right: 1px solid var(--wje-border-color);
        border-radius: 20px 0 0 20px;
      }

      .expanded-sliding-stage wje-sliding-container[direction="left"]:not(.expanded)::part(sliding-container) {
        border-left: 1px solid var(--wje-border-color);
        border-radius: 0 20px 20px 0;
      }

      .expanded-sliding-stage wje-sliding-container.expanded[expanded-direction="right"]::part(sliding-container) {
        border-right: 1px solid var(--wje-border-color);
        border-radius: 20px 0 0 20px;
      }

      .expanded-sliding-stage wje-sliding-container.expanded[expanded-direction="left"]::part(sliding-container) {
        border-left: 1px solid var(--wje-border-color);
        border-radius: 0 20px 20px 0;
      }

      .expanded-sliding-stage wje-sliding-container::part(expanded) {
        box-sizing: border-box;
        background: #343640;
      }

      .expanded-sliding-stage wje-sliding-container[expanded-direction="right"]::part(expanded) {
        border-left: 1px solid rgba(255, 255, 255, .08);
        border-radius: 0 20px 20px 0;
      }

      .expanded-sliding-stage wje-sliding-container[expanded-direction="left"]::part(expanded) {
        border-right: 1px solid rgba(255, 255, 255, .08);
        border-radius: 20px 0 0 20px;
      }

      .expanded-sliding-stage wje-sliding-container::part(close-button) {
        top: .9rem;
        right: .85rem;
      }

      .expanded-sliding-panel {
        box-sizing: border-box;
        width: 100%;
        height: 100%;

        h3,
        p {
          margin: 0;
        }

        &.base {
          display: flex;
          overflow: hidden;
          flex-direction: column;
          background: var(--wje-background);

          .expanded-detail-scroll {
            flex: 1 1 auto;
            overflow: auto;
            padding: 1.25rem;

            .expanded-detail-header {
              padding-right: 2.25rem;

              .expanded-detail-status {
                display: inline-flex;
                margin-bottom: .8rem;
                padding: .28rem .55rem;
                border-radius: 999px;
                color: #6946df;
                font-size: .68rem;
                font-weight: 700;
                background: rgba(121, 93, 233, .12);
              }

              h3 {
                font-size: 1.2rem;
                line-height: 1.3;
              }

              .expanded-detail-meta {
                margin-top: .35rem !important;
                color: var(--wje-color-contrast-8, #667085);
                font-size: .76rem;
              }
            }

            .expanded-file-card {
              display: grid;
              grid-template-columns: 2.4rem minmax(0, 1fr) auto;
              align-items: center;
              gap: .7rem;
              margin: 1.2rem 0;
              padding: .75rem;
              border: 1px solid var(--wje-border-color);
              border-radius: 12px;
              background: var(--wje-background-secondary, #f7f8fa);

              .expanded-file-icon {
                display: grid;
                width: 2.4rem;
                height: 2.4rem;
                place-items: center;
                border-radius: 9px;
                color: #6946df;
                background: rgba(121, 93, 233, .12);
              }

              .expanded-file-copy {
                min-width: 0;

                strong,
                small {
                  display: block;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                }

                strong {
                  font-size: .78rem;
                }

                small {
                  margin-top: .18rem;
                  color: var(--wje-color-contrast-8, #667085);
                  font-size: .68rem;
                }
              }
            }

            .expanded-template-label {
              margin-bottom: 1.2rem;
              color: var(--wje-color-contrast-8, #667085);
              font-size: .72rem;
              line-height: 1.5;

              .expanded-template-link {
                color: #7353e8;
              }
            }

            .expanded-form-section {
              padding-top: 1.1rem;
              border-top: 1px solid var(--wje-border-color);

              .expanded-form-section-title {
                margin-bottom: 1rem;
                color: var(--wje-color-contrast-8, #667085);
                font-size: .68rem;
                font-weight: 700;
                letter-spacing: .04em;
                text-transform: uppercase;
              }

              .expanded-mock-field {
                margin-bottom: .9rem;

                label {
                  display: block;
                  margin-bottom: .35rem;
                  font-size: .72rem;
                }

                .expanded-mock-input {
                  display: flex;
                  min-height: 2.4rem;
                  align-items: center;
                  justify-content: space-between;
                  padding: 0 .7rem;
                  border: 1px solid var(--wje-border-color);
                  border-radius: 8px;
                  color: var(--wje-color-contrast-7, #7b8494);
                  font-size: .75rem;
                  background: var(--wje-background);
                }
              }
            }
          }

          .expanded-detail-actions {
            position: relative;
            z-index: 2;
            display: grid;
            flex: 0 0 auto;
            grid-template-columns: 1fr 1fr;
            gap: .55rem;
            padding: .85rem 1.25rem 1.1rem;
            border-top: 1px solid var(--wje-border-color);
            background: color-mix(in srgb, var(--wje-background) 92%, transparent);
            backdrop-filter: blur(12px);

            .expanded-submit {
              grid-column: 1 / -1;
            }
          }
        }

        &.preview {
          display: flex;
          overflow: hidden;
          flex-direction: column;
          color: #f7f7f9;
          background: #343640;

          .expanded-preview-toolbar {
            display: flex;
            min-height: 56px;
            align-items: center;
            gap: .75rem;
            padding: 0 1rem;
            border-bottom: 1px solid rgba(255, 255, 255, .09);
            background: #2c2e37;

            .expanded-preview-title {
              min-width: 0;
              margin-right: auto;

              strong,
              small {
                display: block;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
              }

              strong {
                font-size: .76rem;
                font-weight: 600;
              }

              small {
                margin-top: .12rem;
                color: rgba(255, 255, 255, .5);
                font-size: .65rem;
              }
            }

            .expanded-preview-controls {
              display: flex;
              align-items: center;
              gap: .5rem;
              color: rgba(255, 255, 255, .58);
              font-size: .68rem;
              white-space: nowrap;

              span + span::before {
                margin-right: .5rem;
                color: rgba(255, 255, 255, .24);
                content: '·';
              }
            }

            .expanded-preview-close {
              --wje-button-color: rgba(255, 255, 255, .86);
              --wje-button-border-color: transparent;

              &::part(native) {
                color: rgba(255, 255, 255, .86);
              }
            }
          }

          .expanded-pdf-surface {
            flex: 1 1 auto;
            overflow: auto;
            padding: 1.75rem;
            background:
              radial-gradient(circle at 50% 0, rgba(255, 255, 255, .05), transparent 42%),
              #3b3d47;

            .expanded-pdf-page {
              box-sizing: border-box;
              width: min(100%, 360px);
              min-height: 640px;
              margin: 0 auto;
              padding: 2.8rem 2.4rem;
              color: #25252b;
              font-family: Georgia, 'Times New Roman', serif;
              background: #fff;

              h4 {
                margin: 0 0 2rem;
                text-align: center;
                font-size: 1rem;
                letter-spacing: .03em;
              }

              h5 {
                margin: 1.4rem 0 .55rem;
                font-size: .78rem;
              }

              p {
                margin: 0 0 .55rem;
                font-size: .68rem;
                line-height: 1.65;
              }

              .expanded-pdf-placeholder {
                padding: 0 .15rem;
                border-radius: 3px;
                background: #fff0b8;
              }
            }
          }
        }
      }

      @media (max-width: 900px) {
        .sliding-container-demo {
          width: calc(100% - 1rem);
        }

        .expanded-playground {
          .control-container {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        .expanded-sliding-stage,
        .expanded-sliding-stage wje-sliding-container {
          height: 560px;
          min-height: 560px;
        }

        .expanded-workspace-card {
          padding: 1.5rem;
        }
      }

      @media (max-width: 560px) {
        .expanded-playground {
          .control-container {
            grid-template-columns: 1fr;
          }
        }
      }
    </style>

<div class="container sliding-container-demo">
    <h2>Sliding container playground</h2>
    <p class="expanded-demo-description">
        Nastavte správanie komponentu, otvorte detail dokumentu a následne použite tlačidlo Náhľad.
        Zmeny v ovládacom paneli sa aplikujú priamo na ukážku.
    </p>
    <div class="playground expanded-playground">
        <div class="content">
          <div class="control-container" aria-label="Nastavenia expanded sliding containera">
            <div class="control-container-heading">
                <h3>Nastavenia komponentu</h3>
                <p>Atribúty sa aplikujú okamžite</p>
            </div>

            <div class="control-container-options">
                <wje-toggle data-expanded-demo-attribute="hide-button">
                    hide-button
                </wje-toggle>

                <wje-toggle data-expanded-demo-attribute="has-opacity">
                    has-opacity
                </wje-toggle>

                <wje-toggle data-expanded-demo-attribute="sheet-resizable" checked>
                    sheet-resizable
                </wje-toggle>

                <wje-toggle data-expanded-demo-attribute="backdrop" checked>
                    backdrop
                </wje-toggle>

                <wje-toggle data-expanded-demo-attribute="backdrop-dismiss" checked>
                    backdrop-dismiss
                </wje-toggle>
            </div>

            <wje-select
                label="direction"
                variant="standard"
                value="left"
                data-expanded-demo-attribute="direction">
                <wje-option value="left" selected>left</wje-option>
                <wje-option value="right">right</wje-option>
                <wje-option value="bottom">bottom</wje-option>
            </wje-select>

            <wje-select
                label="expanded-direction"
                variant="standard"
                value="right"
                data-expanded-demo-attribute="expanded-direction">
                <wje-option value="left">left</wje-option>
                <wje-option value="right" selected>right</wje-option>
            </wje-select>

            <wje-select
                label="variant"
                variant="standard"
                value="in-place"
                data-expanded-demo-attribute="variant">
                <wje-option value="in-place" selected>in-place</wje-option>
                <wje-option value="over">over</wje-option>
            </wje-select>

            <wje-select
                label="scope (bottom)"
                variant="standard"
                value="container"
                data-expanded-demo-attribute="scope">
                <wje-option value="container" selected>container</wje-option>
                <wje-option value="viewport">viewport</wje-option>
            </wje-select>

            <wje-select
                label="animation-easing"
                variant="standard"
                value="ease-in-out"
                data-expanded-demo-attribute="animation-easing">
                <wje-option value="linear">linear</wje-option>
                <wje-option value="ease">ease</wje-option>
                <wje-option value="ease-in">ease-in</wje-option>
                <wje-option value="ease-out">ease-out</wje-option>
                <wje-option value="ease-in-out" selected>ease-in-out</wje-option>
            </wje-select>

            <wje-input
                label="max-width"
                variant="standard"
                value="340px"
                data-expanded-demo-attribute="max-width">
            </wje-input>

            <wje-input
                label="expanded-width"
                variant="standard"
                value="460px"
                data-expanded-demo-attribute="expanded-width">
            </wje-input>

            <wje-input
                label="max-height"
                variant="standard"
                value="100%"
                data-expanded-demo-attribute="max-height">
            </wje-input>

            <wje-input
                label="animation-duration (ms)"
                variant="standard"
                type="number"
                min="0"
                value="260"
                data-expanded-demo-attribute="animation-duration">
            </wje-input>

            <wje-input
                label="screen-break-point (px)"
                variant="standard"
                type="number"
                min="0"
                placeholder="bez breakpointu"
                data-expanded-demo-attribute="screen-break-point">
            </wje-input>

            <wje-input
                label="sheet-height"
                variant="standard"
                value="55vh"
                data-expanded-demo-attribute="sheet-height">
            </wje-input>

            <wje-input
                label="sheet-min-height"
                variant="standard"
                value="35vh"
                data-expanded-demo-attribute="sheet-min-height">
            </wje-input>

            <wje-input
                label="sheet-max-height"
                variant="standard"
                value="92vh"
                data-expanded-demo-attribute="sheet-max-height">
            </wje-input>

            <wje-input
                label="backdrop background"
                variant="standard"
                value="rgba(15, 23, 42, .45)"
                data-expanded-demo-style="--wje-sliding-container-backdrop-background">
            </wje-input>

            <wje-input
                label="backdrop opacity"
                variant="standard"
                type="number"
                min="0"
                max="1"
                step="0.05"
                value="1"
                data-expanded-demo-style="--wje-sliding-container-backdrop-opacity">
            </wje-input>

            <wje-input
                label="backdrop filter"
                variant="standard"
                value="blur(2px)"
                data-expanded-demo-style="--wje-sliding-container-backdrop-filter">
            </wje-input>

          </div>

          <section class="expanded-direction-demo">
            <div class="expanded-sliding-stage">
                <div class="expanded-workspace-canvas">
                    <div class="expanded-workspace-bar">
                        <div class="expanded-workspace-dots" aria-hidden="true">
                            <span></span><span></span><span></span>
                        </div>
                        <div class="expanded-workspace-path">Dokumenty / Rozpracované / Pracovná zmluva</div>
                        <div class="expanded-workspace-avatar" aria-label="Lukáš Ondrejček">LO</div>
                    </div>

                    <div class="expanded-workspace-content">
                        <div class="expanded-workspace-card">
                            <span class="expanded-workspace-eyebrow">
                                <wje-icon name="sparkles" size="small"></wje-icon>
                                Interactive demo
                            </span>
                            <h3>Vytvorte dokument a skontrolujte ho bez opustenia formulára.</h3>
                            <p>
                                Detail sa otvorí ako klasický sliding container. Náhľad následne pridá druhý,
                                samostatne animovaný panel s ľubovoľným obsahom.
                            </p>
                            <wje-button color="primary" dialog="test-expanded-sliding-container">
                                <wje-icon name="file" slot="start"></wje-icon>
                                Otvoriť detail dokumentu
                            </wje-button>
                            <div class="expanded-workspace-features" aria-label="Demo configuration">
                                <span data-expanded-demo-summary="max-width">base 340px</span>
                                <span data-expanded-demo-summary="expanded-width">expanded 460px</span>
                                <span data-expanded-demo-summary="layout">in-place · left / right</span>
                                <span data-expanded-demo-summary="behavior">close visible · opacity off · no breakpoint</span>
                            </div>
                        </div>
                    </div>
                </div>

                <wje-sliding-container
                    id="expanded-document-demo"
                    trigger="test-expanded-sliding-container"
                    expanded-trigger="test-expanded-sliding-preview"
                    direction="left"
                    expanded-direction="right"
                    max-width="340px"
                    expanded-width="460px"
                    max-height="100%"
                    scope="container"
                    animation-easing="ease-in-out"
                    animation-duration="260"
                    sheet-resizable
                    sheet-height="55vh"
                    sheet-min-height="35vh"
                    sheet-max-height="92vh"
                    backdrop
                    backdrop-dismiss
                    style="
                        --wje-sliding-container-backdrop-background: rgba(15, 23, 42, .45);
                        --wje-sliding-container-backdrop-opacity: 1;
                        --wje-sliding-container-backdrop-filter: blur(2px);
                    "
                    >
                    <section class="expanded-sliding-panel base">
                        <div class="expanded-detail-scroll">
                            <header class="expanded-detail-header">
                                <span class="expanded-detail-status">Koncept</span>
                                <h3>Pracovná zmluva – zamestnanec</h3>
                                <p class="expanded-detail-meta">Naposledy uložené dnes o 14:32</p>
                            </header>

                            <div class="expanded-file-card">
                                <div class="expanded-file-icon">
                                    <wje-icon name="file-text"></wje-icon>
                                </div>
                                <div class="expanded-file-copy">
                                    <strong>pracovna_zmluva_zamestnanec.docx</strong>
                                    <small>24 kB · DOCX</small>
                                </div>
                                <wje-button
                                    fill="link"
                                    size="small"
                                    dialog="test-expanded-sliding-preview"
                                    label="Zobraziť náhľad dokumentu"
                                    aria-label="Zobraziť náhľad dokumentu">
                                    <wje-icon name="eye" slot="start"></wje-icon>
                                    Náhľad
                                </wje-button>
                            </div>

                            <p class="expanded-template-label">
                                Použitá šablóna<br>
                                <span class="expanded-template-link">Pracovná zmluva – zamestnanec</span>
                            </p>

                            <div class="expanded-form-section">
                                <div class="expanded-form-section-title">Údaje na doplnenie</div>
                                <div class="expanded-mock-field">
                                    <label>Dátum nástupu</label>
                                    <div class="expanded-mock-input">
                                        Vyberte dátum
                                        <wje-icon name="calendar" size="small"></wje-icon>
                                    </div>
                                </div>
                                <div class="expanded-mock-field">
                                    <label>Mzda</label>
                                    <div class="expanded-mock-input">1 850 €</div>
                                </div>
                                <div class="expanded-mock-field">
                                    <label>Miesto výkonu práce</label>
                                    <div class="expanded-mock-input">Bratislava</div>
                                </div>
                            </div>

                            <div class="expanded-form-section">
                                <div class="expanded-form-section-title">Podpisy</div>
                                <div class="expanded-mock-field">
                                    <label>Podpis 1</label>
                                    <div class="expanded-mock-input">
                                        Lukáš Ondrejček
                                        <wje-icon name="chevron-down" size="small"></wje-icon>
                                    </div>
                                </div>
                                <div class="expanded-mock-field">
                                    <label>Podpis 2</label>
                                    <div class="expanded-mock-input">
                                        Vyberte zo zoznamu
                                        <wje-icon name="chevron-down" size="small"></wje-icon>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <footer class="expanded-detail-actions">
                            <wje-button class="expanded-submit" color="primary" data-expanded-demo-action="submit">
                                <wje-icon name="send" slot="start"></wje-icon>
                                Uložiť a odoslať na podpis
                            </wje-button>
                            <wje-button data-expanded-demo-action="cancel">Zrušiť</wje-button>
                            <wje-button data-expanded-demo-action="save">Uložiť koncept</wje-button>
                        </footer>
                    </section>

                    <section slot="expanded" class="expanded-sliding-panel preview">
                        <div class="expanded-preview-toolbar">
                            <div class="expanded-preview-title">
                                <strong>pracovna_zmluva_zamestnanec.pdf</strong>
                                <small>Automaticky generovaný náhľad</small>
                            </div>
                            <div class="expanded-preview-controls" aria-label="Informácie o náhľade">
                                <span>Strana 1 z 2</span>
                                <span>100 %</span>
                            </div>
                            <wje-button
                                class="expanded-preview-close"
                                fill="link"
                                size="small"
                                dialog="test-expanded-sliding-preview"
                                label="Zatvoriť náhľad"
                                aria-label="Zatvoriť náhľad">
                                <wje-icon name="x" slot="icon-only"></wje-icon>
                            </wje-button>
                        </div>

                        <div class="expanded-pdf-surface">
                            <article class="expanded-pdf-page" aria-label="Ukážka pracovnej zmluvy">
                                <h4>PRACOVNÁ ZMLUVA</h4>
                                <p>
                                    uzatvorená podľa § 42 a nasl. zákona č. 311/2001 Z. z. Zákonníka práce
                                    medzi zmluvnými stranami:
                                </p>
                                <h5>Zamestnávateľ</h5>
                                <p><strong>InterWay Solutions, s. r. o.</strong></p>
                                <p>Sídlo: Einsteinova 24, 851 01 Bratislava</p>
                                <p>IČO: 47 123 456</p>
                                <h5>Zamestnanec</h5>
                                <p>Meno a priezvisko: <span class="expanded-pdf-placeholder">Lukáš Ondrejček</span></p>
                                <p>Trvalý pobyt: <span class="expanded-pdf-placeholder">Bratislava</span></p>
                                <h5>Článok I. Druh práce</h5>
                                <p>
                                    Zamestnávateľ prijíma zamestnanca na dohodnutý druh práce. Zamestnanec
                                    je povinný vykonávať prácu osobne a v ustanovenom pracovnom čase.
                                </p>
                                <h5>Článok II. Miesto výkonu práce</h5>
                                <p>
                                    Miestom výkonu práce je sídlo zamestnávateľa alebo iné miesto určené
                                    po vzájomnej dohode so zamestnancom.
                                </p>
                            </article>
                        </div>
                    </section>
                </wje-sliding-container>
            </div>
          </section>

        </div>
    </div>

`;

export default class DemoSlidingContainer extends WJElement {
  constructor() {
    super();

    this.expandedDemoActionControls = [];
    this.expandedDemoAttributeControls = [];
    this.expandedDemoObserver = null;
    this.handleExpandedDemoAction = this.handleExpandedDemoAction.bind(this);
    this.handleExpandedDemoAttributeChange = this.handleExpandedDemoAttributeChange.bind(this);
  }

  /**
   * Returns the template for the component.
   * @static
   * @returns {HTMLElement} The template element
   */
  static get customTemplate() {
    return template;
  }

  afterDraw(context, store2, params) {
    const codeSnippet = new CodeSnippet();
    codeSnippet.generateSnippet(this.context);

    this.bindExpandedDemoControls();
  }

  afterDisconnect() {
    this.unbindExpandedDemoControls();
  }

  bindExpandedDemoControls() {
    this.unbindExpandedDemoControls();

    this.context.querySelectorAll('[data-expanded-demo-action]').forEach((control) => {
      control.addEventListener('click', this.handleExpandedDemoAction);
      this.expandedDemoActionControls.push(control);
    });

    this.context.querySelectorAll('[data-expanded-demo-attribute], [data-expanded-demo-style]').forEach((control) => {
      const eventName = control.localName === 'wje-select'
        ? 'wje-select:change'
        : control.localName === 'wje-toggle'
          ? 'wje-toggle:change'
          : 'wje-input:input';
      control.addEventListener(eventName, this.handleExpandedDemoAttributeChange);
      this.expandedDemoAttributeControls.push({ control, eventName });
    });

    const panel = this.context.querySelector('#expanded-document-demo');
    this.positionExpandedDemoPanel(panel);
    this.updateExpandedDemoSummary(panel);

    if (panel) {
      this.expandedDemoObserver = new MutationObserver((records) => {
        if (records.some((record) => record.attributeName === 'variant')) {
          this.syncExpandedDemoVariantControl(panel);
        }
        this.updateExpandedDemoSummary(panel);
      });
      this.expandedDemoObserver.observe(panel, {
        attributes: true,
        attributeFilter: [
          'direction',
          'expanded-direction',
          'variant',
          'max-width',
          'expanded-width',
          'screen-break-point',
          'hide-button',
          'has-opacity',
          'backdrop',
          'sheet-resizable',
          'backdrop-dismiss',
          'scope',
          'sheet-height',
          'sheet-min-height',
          'sheet-max-height',
        ],
      });
    }
  }

  unbindExpandedDemoControls() {
    this.expandedDemoActionControls.forEach((control) => {
      control.removeEventListener('click', this.handleExpandedDemoAction);
    });
    this.expandedDemoActionControls = [];

    this.expandedDemoAttributeControls.forEach(({ control, eventName }) => {
      control.removeEventListener(eventName, this.handleExpandedDemoAttributeChange);
    });
    this.expandedDemoAttributeControls = [];

    this.expandedDemoObserver?.disconnect();
    this.expandedDemoObserver = null;
  }

  getExpandedDemoControlValue(control) {
    const value = Array.isArray(control.value) ? control.value[0] : control.value;
    return String(value ?? '').trim();
  }

  positionExpandedDemoPanel(panel, direction = panel?.direction) {
    const stage = panel?.closest('.expanded-sliding-stage');
    const canvas = stage?.querySelector('.expanded-workspace-canvas');
    if (!stage || !canvas) return;

    if (direction === 'right') {
      if (panel.nextElementSibling !== canvas) stage.insertBefore(panel, canvas);
    } else {
      if (canvas.nextElementSibling !== panel) stage.append(panel);
    }
  }

  updateExpandedDemoSummary(panel) {
    if (!panel) return;

    const baseWidth = this.context.querySelector('[data-expanded-demo-summary="max-width"]');
    const expandedWidth = this.context.querySelector('[data-expanded-demo-summary="expanded-width"]');
    const layout = this.context.querySelector('[data-expanded-demo-summary="layout"]');
    const behavior = this.context.querySelector('[data-expanded-demo-summary="behavior"]');

    if (baseWidth) baseWidth.textContent = `base ${panel.getAttribute('max-width') ?? ''}`;
    if (expandedWidth) expandedWidth.textContent = `expanded ${panel.getAttribute('expanded-width') ?? ''}`;
    if (layout) {
      layout.textContent = panel.direction === 'bottom'
        ? 'over · bottom · expanded unavailable'
        : `${panel.presentationVariant} · ${panel.direction} / ${panel.expandedDirection}`;
    }
    if (behavior) {
      const closeButton = panel.hasAttribute('hide-button') ? 'close hidden' : 'close visible';
      const opacity = panel.hasAttribute('has-opacity') ? 'opacity on' : 'opacity off';
      const breakpoint = panel.getAttribute('screen-break-point');
      const sheetResize = panel.hasAttribute('sheet-resizable') ? 'resizable' : 'fixed height';
      const backdrop = panel.hasAttribute('backdrop') ? 'backdrop on' : 'backdrop off';
      behavior.textContent = panel.direction === 'bottom'
        ? `bottom drawer · scope ${panel.presentationScope} · ${sheetResize} · ${backdrop}`
        : `${closeButton} · ${opacity} · ${backdrop} · ${breakpoint ? `breakpoint ${breakpoint}px` : 'no breakpoint'}`;
    }
  }

  syncExpandedDemoVariantControl(panel) {
    const control = this.context.querySelector('[data-expanded-demo-attribute="variant"]');
    if (!control || this.getExpandedDemoControlValue(control) === panel.variant) return;

    control.querySelectorAll('wje-option').forEach((option) => {
      option.selected = option.value === panel.variant;
    });
    control.value = panel.variant;
    control.selectOption(panel.variant, true);
  }

  async handleExpandedDemoAttributeChange(event) {
    const control = event.currentTarget;
    const attribute = control.dataset.expandedDemoAttribute;
    const styleProperty = control.dataset.expandedDemoStyle;
    const panel = this.context.querySelector('#expanded-document-demo');
    if ((!attribute && !styleProperty) || !panel) return;

    const value = control.localName === 'wje-toggle' ? '' : this.getExpandedDemoControlValue(control);
    this.positionExpandedDemoPanel(panel, attribute === 'direction' ? value : panel.direction);

    if (styleProperty) {
      if (value) {
        panel.style.setProperty(styleProperty, value);
      } else {
        panel.style.removeProperty(styleProperty);
      }
    } else if (control.localName === 'wje-toggle') {
      const checkedValue = control.dataset.expandedDemoCheckedValue;
      if (checkedValue) {
        if (control.checked === true) {
          panel.setAttribute(attribute, checkedValue);
        } else {
          panel.removeAttribute(attribute);
        }
      } else {
        panel.toggleAttribute(attribute, control.checked === true);
      }
    } else {
      if (value) {
        panel.setAttribute(attribute, value);
      } else {
        panel.removeAttribute(attribute);
      }
    }

    await panel.updateComplete;
    this.syncExpandedDemoVariantControl(panel);
    this.updateExpandedDemoSummary(panel);
  }

  updateExpandedDemoStatus(panel, status, message) {
    const statusElement = panel.querySelector('.expanded-detail-status');
    const metaElement = panel.querySelector('.expanded-detail-meta');

    if (statusElement) statusElement.textContent = status;
    if (metaElement) metaElement.textContent = message;
  }

  handleExpandedDemoAction(event) {
    const control = event.currentTarget;
    const panel = control.closest('wje-sliding-container');
    if (!panel) return;

    switch (control.dataset.expandedDemoAction) {
      case 'submit':
        this.updateExpandedDemoStatus(panel, 'Na podpis', 'Dokument bol odoslaný na podpis');
        break;
      case 'cancel':
        panel.close();
        break;
      case 'save':
        this.updateExpandedDemoStatus(panel, 'Uložené', 'Koncept bol uložený práve teraz');
        break;
    }
  }
}

let __esModule = 'true';
export { __esModule };

if (!customElements.get('demo-sliding-container')) {
  window.customElements.define('demo-sliding-container', DemoSlidingContainer);
}
