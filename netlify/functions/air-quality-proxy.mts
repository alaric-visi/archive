import type { Handler, HandlerEvent, HandlerContext } from "@netlify/functions";

const handler: Handler = async (event: HandlerEvent, context: HandlerContext) => {
    const { aqi, z, x, y } = event.queryStringParameters || {};
    const token = process.env.AIR_QUALITY_OPEN_DATA_API;

    if (!token) {
        return {
            statusCode: 503,
            body: JSON.stringify({ error: "Server configuration error: AIR_QUALITY_OPEN_DATA_API environment variable is missing" }),
        };
    }

    if (!aqi || !z || !x || !y) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: "Missing required parameters: aqi, z, x, y" }),
        };
    }

    // Allow only specific AQI types to prevent abuse
    const allowedTypes = ['usepa-aqi', 'usepa-pm25', 'usepa-10', 'usepa-o3', 'usepa-no2', 'usepa-so2', 'usepa-co', 'asean-pm10'];
    if (!allowedTypes.includes(aqi)) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: "Invalid AQI type" }),
        };
    }

    const url = `https://tiles.aqicn.org/tiles/${aqi}/${z}/${x}/${y}.png?token=${token}`;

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
                "Cache-Control": "public, max-age=3600", // Cache for 1 hour (data changes more frequently than base maps)
            },
            body: buffer.toString("base64"),
            isBase64Encoded: true,
        };
    } catch (error) {
        console.error("Error fetching air quality tile:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Failed to fetch tile" }),
        };
    }
};

export { handler };
