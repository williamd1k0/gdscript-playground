async function requestFunction(endpoint, params, method = 'GET') {
	const url = new URL(endpoint, document.baseURI);
	const options = {method};
	if (method === 'POST') {
		options.headers = {'Content-Type': 'application/json'};
		options.body = JSON.stringify(params);
	} else {
		for (const [key, value] of new URLSearchParams(params)) {
			url.searchParams.set(key, value);
		}
	}
	const response = await fetch(url, options);
	if (!response.ok) throw new Error('HTTP ' + response.status);
	return response;
}
