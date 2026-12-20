import { setBasePath } from '/wje-elementy/base-path.js';

// The bundle registers its translations before React mounts the documentation.
window.translations ??= new Map();
setBasePath('/wje-elementy/');
