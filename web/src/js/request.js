async function requestFunction(endpoint, params) {
	const url = new URL(endpoint, document.baseURI);
	for (const [key, value] of new URLSearchParams(params)) {
		url.searchParams.set(key, value);
	}
	const response = await fetch(url);
	if (!response.ok) throw new Error('HTTP ' + response.status);
	return response;
}
