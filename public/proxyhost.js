"use strict";
// No proxy server for pages that have none (the single vodious.svg file): games load straight from their hosts and
// a search opens in a new tab.
(() => {
	window.VodiousProxy = { get: () => "", url: () => "" };
})();
