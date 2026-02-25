export default {
	async fetch(request) {
		const url = new URL(request.url);
		const eventParam = url.searchParams.get("event");

		if (!eventParam) {
			return new Response("Missing ?event=ISO_DATE", { status: 400 });
		}

		const eventDate = new Date(eventParam);
		const now = new Date();

		const diff = eventDate.getTime() - now.getTime();

		if (diff <= 0) {
			return svgResponse("Event Started");
		}

		const days = Math.floor(diff / (1000 * 60 * 60 * 24));
		const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
		const minutes = Math.floor((diff / (1000 * 60)) % 60);

		const label = `${days}d ${hours}h ${minutes}m`;

		return svgResponse(label);
	}
} satisfies ExportedHandler<Env>;


function svgResponse(text: string) {
	const svg = `
	<svg width="600" height="200" xmlns="http://www.w3.org/2000/svg">
	  <rect width="100%" height="100%" fill="black"/>
	  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
			font-size="64" fill="white" font-family="Arial, sans-serif">
		${text}
	  </text>
	</svg>
	`;

	return new Response(svg, {
		headers: {
			"Content-Type": "image/svg+xml",
			"Cache-Control": "no-store, no-cache, must-revalidate",
		}
	});
}