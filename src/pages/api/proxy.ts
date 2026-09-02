export const prerender = false;

export async function GET({ request }) {
    const url = new URL(request.url).searchParams.get('url');

    if (!url) {
        return new Response('URL parameter is required', { status: 400 });
    }

    // Ensure it's a gutenberg URL to prevent abuse
    if (!url.startsWith('https://www.gutenberg.org/')) {
        return new Response('Invalid URL. Only Project Gutenberg URLs are allowed.', { status: 400 });
    }

    try {
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (compatible; NetlifyProxy/1.0)',
            }
        });
        
        if (!response.ok) {
            return new Response(`Failed to fetch: ${response.statusText}`, { status: response.status });
        }

        const text = await response.text();
        
        return new Response(text, {
            status: 200,
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Access-Control-Allow-Origin': '*',
                'Cache-Control': 'public, max-age=31536000'
            }
        });
    } catch (error) {
        return new Response(`Proxy error: ${error.message}`, { status: 500 });
    }
}
