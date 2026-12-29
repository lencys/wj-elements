---
title: API Index
---

import APIList from '@components/page/api/APIList';

<head>
  <title>Prehľad API | WebJET Elements</title>
  <meta
    name="description"
    content="Každý WebJET komponent sa skladá z jedného alebo viacerých custom elementov. Každý element zasa môže sprístupňovať vlastnosti, metódy, eventy a custom CSS vlastnosti."
  />
</head>

Každý [WebJET komponent](/components) sa skladá z jedného alebo viacerých [custom elementov](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_custom_elements). Každý element zasa môže sprístupňovať svoje vlastnosti, metódy, eventy a custom CSS vlastnosti.

### HTTP požiadavky cez UniversalService

Komponenty odvodené od `WJElement` majú službu dostupnú ako `this.service`. Metódy štandardne vracajú parsovaný JSON. Posledný voliteľný objekt dopĺňa hlavičky a určuje spracovanie odpovede; pôvodné argumenty aj predvolené správanie zostávajú zachované.

```js
get(url, action, dispatchMethod = true, signal = null, options = {})
post(url, data, action, dispatchMethod = true, signal = null, options = {})
put(url, data, action, dispatchMethod = true, signal = null, options = {})
patch(url, data, action, dispatchMethod = true, signal = null, options = {})
delete(url, data, action, dispatchMethod = true, signal = null, options = {})
```

`options.headers` je obyčajný objekt, ktorý dopĺňa predvolený `Content-Type: application/json`; rovnaký názov hlavičky môže prepísať. Pri `dispatchMethod: true` režimy `data` a `blob` odovzdajú akcii už spracovaný výsledok. S `dispatchMethod: false` výsledok spracuje priamo volajúci; túto voľbu používaj aj pri surovej odpovedi `response`:

- `response` vráti pôvodný `Response` bez čítania tela. Stav HTTP a telo spracuje volajúci.
- `data` načíta JSON alebo `null` pri prázdnej odpovedi. Pri obálke s boolean `success` vráti jej `data`; samostatný DTO, stránku či pole zachová.
- `blob` pri úspešnej odpovedi bez JSON Content-Type vráti `{ blob, filename }`. Názov dekóduje z `Content-Disposition`, pri chýbajúcom názve je `filename: null`. JSON odpoveď spracuje rovnako ako režim `data`.

```js
const data = await this.service.patch(url, values, null, false, controller.signal, {
  headers: { 'If-Match': String(version) },
  responseType: 'data',
});
```

Pri `dispatchMethod: false` režimy `data` a `blob` odmietnu neúspešný HTTP stav aj JSON odpoveď so `success: false`. Chyba obsahuje `status`, `response` a `warning`. Neplatný JSON a sieťová chyba majú `ambiguous: true` pri metóde inej než GET: zápis mohol prebehnúť bez použiteľnej odpovede. Služba požiadavky automaticky neopakuje. `AbortSignal` zruší požiadavku aj výsledok, ktorého telo sa dokončilo až po zrušení; `AbortError` sa zachová.

Pri `dispatchMethod: true` zostáva zachované pôvodné zachytenie chyby v store vetve: služba ju vypíše cez `console.error` a výsledok je `undefined`. Ak má komponent chybu spracovať cez `try/catch`, použite `dispatchMethod: false`.

Bez uvedenia týchto režimov zostáva pôvodné spracovanie JSON vrátane store dispatch a HTTP chýb nezmenené. Služba nerozhoduje o doménových enumoch, oprávneniach ani opakovaní operácie.

### Notifikácie zo serverovej odpovede

Od verzie **0.11.0** môžete v režimoch `data` a `blob` zapnúť `options.notify: true`. Služba zavolá
existujúce `window.notify(message, true, type)` hostiteľskej aplikácie, ak JSON obsahuje neprázdnu textovú
správu `message` a boolean `success`, prípadne ide o neúspešný HTTP stav. Samotný import WJ Elements
funkciu `window.notify` neregistruje. Ak nie je dostupná, služba spracuje odpoveď bez notifikácie.

| Odpoveď | Tretí argument `window.notify` |
| --- | --- |
| `warning: true`, aj pri `success: false` | `'WARNING'` |
| Úspešný HTTP stav a `success: true` | `true` |
| Neúspešný HTTP stav alebo `success: false` | `false` |

Notifikácia nemení výsledok požiadavky: úspešná obálka vracia `data` alebo `null` a chyba zostáva
chybou. Ak služba chybu už zobrazila, pridá k nej `error.notified: true`. Pri vlastnom spracovaní
chyby tento príznak skontrolujte, aby ste rovnakú správu nezobrazili dvakrát:

```js
try {
  const data = await this.service.patch(url, values, null, false, controller.signal, {
    responseType: 'data',
    notify: true,
  });
  // Pokračujte so spracovanými dátami.
} catch (error) {
  if (error.name === 'AbortError') return;
  if (!error.notified && typeof window.notify === 'function') {
    window.notify(error.message, true, error.warning ? 'WARNING' : false);
  }
  // Tu spracujte stav chyby vo formulári; operáciu automaticky neopakujte.
}
```

Bez `notify: true` je služba tichá. Voľba nemá účinok pri predvolenom JSON spracovaní ani v režime
`response`. Úspešné binárne exporty, prázdne odpovede, prázdne správy a úspešné DTO bez boolean
`success` notifikáciu nevyvolajú. Neplatný JSON, sieťové chyby a zrušené požiadavky tiež nemajú
serverovú notifikáciu. Pravidlo pre `dispatchMethod: true` uvedené vyššie platí aj s `notify`.

Každé tlačidlo načíta lokálny súbor JSON. V režimoch `data` aj `blob` zobrazí ukážková funkcia
`window.notify` jednu správu cez `wje-toast`. Po vypnutí notifikácií sa výsledok zobrazí iba pod tlačidlami.
Režim `blob` určuje spracovanie odpovede. Adresa API musí používať HTTP alebo HTTPS.

Ak chcete ukážku spustiť u seba, uložte `index.html` a všetky tri súbory JSON z kariet do rovnakého
priečinka a otvorte stránku cez lokálny webový server.

import Notifications from '@site/static/usage/v1/universal-service/notifications/index.md';

<Notifications />

### Príklady spracovania odpovede

Režim `response` použite, keď potrebujete skontrolovať stav alebo hlavičky pred načítaním tela. Služba telo nečíta ani neodmietne HTTP chybu; nasledujúca ukážka vykoná tieto kroky vo volajúcom komponente a zvládne aj prázdnu odpoveď `204`.

```js
const response = await this.service.get(url, null, false, null, {
  responseType: 'response',
});
if (!response.ok) throw new Error(`HTTP ${response.status}`);

const etag = response.headers.get('ETag');
const data = response.status === 204 ? null : await response.json();
```

Režim `blob` je určený napríklad pre export. Súbor automaticky nesťahuje; poskytne jeho bajty a názov na ďalšie spracovanie. Ukážka rozlíši binárny súbor od JSON odpovede, ktorú endpoint môže vrátiť namiesto súboru. Ak server neposlal `Content-Disposition`, názov je `null` a zvolí ho volajúci.

```js
const result = await this.service.get(exportUrl, null, false, null, {
  responseType: 'blob',
});
if (result?.blob instanceof Blob) {
  console.log({ filename: result.filename, size: result.blob.size, type: result.blob.type });
} else {
  console.log('JSON response:', result);
}
```

<APIList sidebar={require('@site/sidebars.js').default} />
