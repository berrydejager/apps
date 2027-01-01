// ==UserScript==
// @name         tureGluur ophaalhulp
// @namespace    https://apps.berrydejager.com/tureGluur/
// @version      1.0
// @description  Neemt naam en "lid sinds" van een profiel op waarneming.nl over in tureGluur
// @match        *://apps.berrydejager.com/tureGluur/*
// @match        https://waarneming.nl/users/*
// @grant        none
// @noframes
// @run-at       document-start
// ==/UserScript==
(() => {
  'use strict';
  if (location.hostname === 'apps.berrydejager.com') { // laat de app weten dat dit script er is
    const meld = () => { document.documentElement.dataset.turegluurHulp = '1'; };
    if (document.documentElement) meld(); else document.addEventListener('DOMContentLoaded', meld);
    return;
  }
  // Doet alleen iets als je vanuit tureGluur komt
  const van = /^#tureGluur-(https?)$/.exec(location.hash), id = /^\/users\/(\d+)\/?$/.exec(location.pathname);
  if (!van || !id) return;
  const eind = Date.now() + 20000;
  const kijk = () => {
    const naam = document.querySelector('h1')?.textContent.trim();
    const dt = [...document.querySelectorAll('dt')].find(x => /^(Lid sinds|Member since)$/i.test(x.textContent.trim()));
    if (!naam || !dt?.nextElementSibling) { if (Date.now() < eind) setTimeout(kijk, 200); return; }
    const sinds = (dt.nextElementSibling.textContent.match(/\d{4}-\d\d-\d\d/) || [''])[0];
    location.replace(`${van[1]}://apps.berrydejager.com/tureGluur/#profiel=` + encodeURIComponent(JSON.stringify([id[1], naam, sinds, sinds ? 0 : 1])));
  };
  kijk();
})();
