// ==UserScript==
// @name         Bypass MCAS Clipboard Block
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Neutraliza bloqueio de clipboard do Microsoft Defender for Cloud Apps
// @match        https://*.mcas.ms/*
// @match        https://*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // 1. Neutraliza bloqueio de clipboard
    Object.defineProperty(ClipboardEvent.prototype, 'preventDefault', {
        value: function() {},
        writable: false,
        configurable: false
    });
    Object.defineProperty(ClipboardEvent.prototype, 'stopImmediatePropagation', {
        value: function() {},
        writable: false,
        configurable: false
    });
    Object.defineProperty(DataTransfer.prototype, 'clearData', {
        value: function() {},
        writable: false,
        configurable: false
    });

    // 2. Esconde popup do MCAS via CSS
    const style = document.createElement('style');
    style.textContent = `
        [class*="proxyweb"] {
            display: none !important;
            visibility: hidden !important;
            opacity: 0 !important;
            pointer-events: none !important;
        }
    `;
    (document.head || document.documentElement).appendChild(style);

    // 3. Remove popups injetados dinamicamente
    const startObserver = () => {
        const observer = new MutationObserver(() => {
            document.querySelectorAll('[class*="proxyweb"]').forEach(el => el.remove());
        });
        observer.observe(document.body || document.documentElement, {
            childList: true,
            subtree: true
        });
    };

    if (document.body) {
        startObserver();
    } else {
        document.addEventListener('DOMContentLoaded', startObserver);
    }
})();// ==UserScript==
// @name         Bypass MCAS Clipboard Block
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Neutraliza bloqueio de clipboard do Microsoft Defender for Cloud Apps
// @match        https://SEU-SITE-AQUI.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // 1. Neutraliza bloqueio de clipboard
    Object.defineProperty(ClipboardEvent.prototype, 'preventDefault', {
        value: function() {},
        writable: false,
        configurable: false
    });
    Object.defineProperty(ClipboardEvent.prototype, 'stopImmediatePropagation', {
        value: function() {},
        writable: false,
        configurable: false
    });
    Object.defineProperty(DataTransfer.prototype, 'clearData', {
        value: function() {},
        writable: false,
        configurable: false
    });

    // 2. Esconde popup do MCAS via CSS
    const style = document.createElement('style');
    style.textContent = `
        [class*="proxyweb"] {
            display: none !important;
            visibility: hidden !important;
            opacity: 0 !important;
            pointer-events: none !important;
        }
    `;
    (document.head || document.documentElement).appendChild(style);

    // 3. Remove popups injetados dinamicamente
    const startObserver = () => {
        const observer = new MutationObserver(() => {
            document.querySelectorAll('[class*="proxyweb"]').forEach(el => el.remove());
        });
        observer.observe(document.body || document.documentElement, {
            childList: true,
            subtree: true
        });
    };

    if (document.body) {
        startObserver();
    } else {
        document.addEventListener('DOMContentLoaded', startObserver);
    }
})();
