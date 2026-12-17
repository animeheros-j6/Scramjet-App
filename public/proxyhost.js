"use strict";
// The Vodious server that runs the proxy. Pages with no server behind them (the single vodious.svg file) send games
// and searches that need the proxy to it: <server>/go.html?u=<address>
(() => {
	const HOST = "https://vodious.onrender.com";
	window.VodiousProxy = { get: () => HOST, url: (target) => HOST + "/go.html?u=" + encodeURIComponent(target) };
})();
