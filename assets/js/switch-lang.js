(() => {
	let location = window.location;
	let params = new URLSearchParams(location.search);
	let wantLang = params.get('lang');

	if (wantLang) {
		let linkElement = document.querySelector('link[rel=alternate][hreflang=' + wantLang + ']');

		if (linkElement) {
			let wantURL = linkElement.href;

			if (wantURL && wantURL !== location.origin + location.pathname) {
				// preserve other params
				params.delete('lang');
				if (params.size > 0) {
					wantURL += '?' + params.toString();
				}

				location.href = wantURL;
			}
		}
	}
})();
