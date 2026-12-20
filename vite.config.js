import { defineConfig } from 'vite';
import terser from '@rollup/plugin-terser';
import dotenv from 'dotenv';
import path from 'path';
import dts from 'vite-plugin-dts'

/** @type {import('vite').UserConfig} */
export default defineConfig(({ mode }) => {
  dotenv.config({ path: path.resolve(__dirname, `.env.${mode}`) });

  const devAliases = mode === 'development'
    ? [
        // Keep the local demo wired to source modules so a long-lived Vite server
        // does not continue serving stale transformed files from `/dist`.
        { find: /^\/dist\/wje-master\.js$/, replacement: path.resolve(__dirname, './packages/index.js') },
        { find: /^\/dist\/base-path\.js$/, replacement: path.resolve(__dirname, './packages/utils/base-path.js') },
        { find: /^\/dist\/wje-element\.js$/, replacement: path.resolve(__dirname, './packages/wje-element/element.js') },
        { find: /^\.\.\/\.\.\/dist\/wje-element\.js$/, replacement: path.resolve(__dirname, './packages/wje-element/element.js') },
        { find: /^\.\.\/\.\.\/\.\.\/dist\/wje-element\.js$/, replacement: path.resolve(__dirname, './packages/wje-element/element.js') },
      ]
    : [];

  return {
    server: {
      port: 5174,
      watch: {
        paths: ['dist/**/*'],
        ignored: ['node_modules', 'dist', 'public'],
        usePolling: true,
        interval: 1000,
      },
    },
    ...(mode === 'development'
      ? {
        define: {
          'process.env.VITE_ICON_ASSETS_URL': JSON.stringify(
            process.env.VITE_ICON_ASSETS_URL || 'http://localhost:3000'
          ),
          'process.env.VITE_URL': JSON.stringify(process.env.VITE_URL || 'http://localhost:3000'),
        },
      }
      : {}),
    base: '/',
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `$injectedColor: orange;`,
        },
      },
    },
    plugins: [
      dts({
        entryRoot: '.',
        outDir: 'dist',
      }),
      ...(mode === 'production' ? [terser()] : []),
    ],
    build: {
      assetsInlineLimit: 0,
      target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
      minify: false,
      cssMinify: mode === 'production' ? 'esbuild' : false,
      sourcemap: true,
      cssCodeSplit: true,
      outDir: './dist',
      lib: {
        entry: {
          'animations': './packages/utils/animations.js',
          'base-path': './packages/utils/base-path.js',
          'date': './packages/utils/date.js',
          'element-utils': './packages/utils/element-utils.js',
          'event': './packages/utils/event.js',
          'localize': './packages/utils/localize.js',
          'permissions': './packages/utils/permissions.js',
          'universal-service': './packages/utils/universal-service.js',
          'utils': './packages/utils/utils.js',
          'light': './packages/themes/light.css',
          'dark': './packages/themes/dark.css',
          'skeleton': './packages/styles/skeleton.css',
          'styles': './packages/styles/styles.css',
          'master': './packages/index.js',
          'accordion': './packages/wje-accordion/accordion.js',
          'accordion-item': './packages/wje-accordion-item/accordion-item.js',
          'animation': './packages/wje-animation/animation.js',
          'aside': './packages/wje-aside/aside.js',
          'avatar': './packages/wje-avatar/avatar.js',
          'badge': './packages/wje-badge/badge.js',
          'breadcrumb': './packages/wje-breadcrumb/breadcrumb.js',
          'breadcrumbs': './packages/wje-breadcrumbs/breadcrumbs.js',
          'button': './packages/wje-button/button.js',
          'button-group': './packages/wje-button-group/button-group.js',
          'card': './packages/wje-card/card.js',
          'card-header': './packages/wje-card-header/card-header.js',
          'card-content': './packages/wje-card-content/card-content.js',
          'card-controls': './packages/wje-card-controls/card-controls.js',
          'card-subtitle': './packages/wje-card-subtitle/card-subtitle.js',
          'card-title': './packages/wje-card-title/card-title.js',
          'carousel': './packages/wje-carousel/carousel.js',
          'carousel-item': './packages/wje-carousel-item/carousel-item.js',
          'checkbox': './packages/wje-checkbox/checkbox.js',
          'chip': './packages/wje-chip/chip.js',
          'col': './packages/wje-col/col.js',
          'color-picker': './packages/wje-color-picker/color-picker.js',
          'copy-button': './packages/wje-copy-button/copy-button.js',
          'container': './packages/wje-container/container.js',
          'dialog': './packages/wje-dialog/dialog.js',
          'divider': './packages/wje-divider/divider.js',
          'dropdown': './packages/wje-dropdown/dropdown.js',
          'element': './packages/wje-element/element.js',
          'file-upload': './packages/wje-file-upload/file-upload.js',
          'file-upload-item': './packages/wje-file-upload-item/file-upload-item.js',
          'form': './packages/wje-form/form.js',
          'footer': './packages/wje-footer/footer.js',
          'format-digital': './packages/wje-format-digital/format-digital.js',
          'grid': './packages/wje-grid/grid.js',
          'header': './packages/wje-header/header.js',
          'icon': './packages/wje-icon/icon.js',
          'icon-library': './packages/wje-icon/service/library.js',
          'icon-picker': './packages/wje-icon-picker/icon-picker.js',
          'img': './packages/wje-img/img.js',
          'img-comparer': './packages/wje-img-comparer/img-comparer.js',
          'infinite-scroll': './packages/wje-infinite-scroll/infinite-scroll.js',
          'input': './packages/wje-input/input.js',
          'input-file': './packages/wje-input-file/input-file.js',
          'item': './packages/wje-item/item.js',
          'kanban': './packages/wje-kanban/kanban.js',
          'label': './packages/wje-label/label.js',
          "level-indicator": "packages/wje-level-indicator/level-indicator.js",
          'list': './packages/wje-list/list.js',
          'main': './packages/wje-main/main.js',
          'masonry': './packages/wje-masonry/masonry.js',
          'menu': './packages/wje-menu/menu.js',
          'menu-button': './packages/wje-menu-button/menu-button.js',
          'menu-item': './packages/wje-menu-item/menu-item.js',
          'menu-label': './packages/wje-menu-label/menu-label.js',
          'option': './packages/wje-option/option.js',
          'options': './packages/wje-options/options.js',
          'orgchart': 'packages/wje-orgchart/orgchart.js',
          "orgchart-group": 'packages/wje-orgchart-group/orgchart-group.js',
          "orgchart-item": 'packages/wje-orgchart-item/orgchart-item.js',
          "pagination": "packages/wje-pagination/pagination.js",
          'popup': './packages/wje-popup/popup.js',
          'progress-bar': './packages/wje-progress-bar/progress-bar.js',
          'qr-code': './packages/wje-qr-code/qr-code.js',
          'radio': './packages/wje-radio/radio.js',
          'radio-group': './packages/wje-radio-group/radio-group.js',
          'rate': './packages/wje-rate/rate.js',
          'relative-time': './packages/wje-relative-time/relative-time.js',
          'reorder': './packages/wje-reorder/reorder.js',
          'reorder-dropzone': './packages/wje-reorder-dropzone/reorder-dropzone.js',
          'reorder-handle': './packages/wje-reorder-handle/reorder-handle.js',
          'reorder-item': './packages/wje-reorder-item/reorder-item.js',
          'route': './packages/wje-route/route.js',
          'routerx': './packages/wje-router/router.js',
          'router-link': './packages/wje-router-link/router-link.js',
          'router-outlet': './packages/wje-router-outlet/router-outlet.js',
          'row': './packages/wje-row/row.js',
          'select': './packages/wje-select/select.js',
          'slider': './packages/wje-slider/slider.js',
          'sliding-container': './packages/wje-sliding-container/sliding-container.js',
          'split-view': './packages/wje-split-view/split-view.js',
          'status': './packages/wje-status/status.js',
          'step': './packages/wje-step/step.js',
          'stepper': './packages/wje-stepper/stepper.js',
          'store': './packages/wje-store/store.js',
          'tab': './packages/wje-tab/tab.js',
          'tab-group': './packages/wje-tab-group/tab-group.js',
          'tab-panel': './packages/wje-tab-panel/tab-panel.js',
          'textarea': './packages/wje-textarea/textarea.js',
          'thumbnail': './packages/wje-thumbnail/thumbnail.js',
          'toast': './packages/wje-toast/toast.js',
          'toggle': './packages/wje-toggle/toggle.js',
          'toolbar': './packages/wje-toolbar/toolbar.js',
          'toolbar-action': './packages/wje-toolbar-action/toolbar-action.js',
          'tooltip': './packages/wje-tooltip/tooltip.js',
          'tree': './packages/wje-tree/tree.js',
          'tree-item': './packages/wje-tree-item/tree-item.js',
          'visually-hidden': './packages/wje-visually-hidden/visually-hidden.js',
        },
        name: 'WjElements',
        fileName: (format, name) => {
          const noPrefix = ['animations', 'base-path', 'date', 'element-utils', 'event', 'localize', 'permissions', 'universal-service', 'utils']

          if (noPrefix.some((prefix) => name === prefix)) return name + '.js';
          return 'wje-' + name + '.js';
        },
        formats: ['es'],
        publicDir: false,
      },
    },
    optimizeDeps: {
      include: ['slick-router'],
    },
    resolve: {
      alias: [
        ...devAliases,
        { find: 'wje-master', replacement: path.resolve(__dirname, './dist/wje-master.js') },
        { find: './middlewares/router-links.js', replacement: 'slick-router/middlewares/router-links.js' },
      ],
    },
  };
});
