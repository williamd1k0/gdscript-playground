async function requestFunction(endpoint, token, params) {
	const url = new URL(endpoint, document.baseURI);
	for (const [key, value] of new URLSearchParams(params)) {
		url.searchParams.set(key, value);
	}
	const response = await fetch(url, {
		headers: {'X-Require-Whisk-Auth': token},
	});
	if (!response.ok) throw new Error('HTTP ' + response.status);
	return response;
}
