import type { Handler, HandlerEvent, HandlerContext } from "@netlify/functions";

const handler: Handler = async (event: HandlerEvent, context: HandlerContext) => {
    const { layer, z, x, y } = event.queryStringParameters || {};
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!apiKey) {
        return {
            statusCode: 503, // Service Unavailable (Configuration Error)
            body: JSON.stringify({ error: "Server configuration error: OPENWEATHER_API_KEY environment variable is missing" }),
        };
    }

    if (!layer || !z || !x || !y) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: "Missing required parameters: layer, z, x, y" }),
        };
    }

    const url = `https://tile.openweathermap.org/map/${layer}/${z}/${x}/${y}.png?appid=${apiKey}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            return {
                statusCode: response.status,
                body: `Upstream error: ${response.statusText}`,
            }
        }

        const arrayBuffer = await response.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        return {
            statusCode: 200,
            headers: {
                "Content-Type": "image/png",
                "Cache-Control": "public, max-age=86400", // Cache for 1 day
            },
            body: buffer.toString("base64"),
            isBase64Encoded: true,
        };
    } catch (error) {
        console.error("Error fetching weather tile:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Failed to fetch tile" }),
        };
    }
};

export { handler };
