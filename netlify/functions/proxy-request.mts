import type { Context } from "@netlify/functions"

export default async (req: Request, context: Context) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Accept',
      },
      status: 204
    });
  }

  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  try {
    const body = await req.json();
    const { targetUrl, method = 'GET', options = {} } = body;

    let finalTargetUrl = targetUrl;
    if (finalTargetUrl.includes('{{CURRENCY_FREAKS_API_KEY}}')) {
      finalTargetUrl = finalTargetUrl.replace('{{CURRENCY_FREAKS_API_KEY}}', process.env.CURRENCY_FREAKS_API_KEY || '');
    }

    if (!finalTargetUrl) {
      return new Response('targetUrl is required', { status: 400 });
    }

    // Process headers and substitute {{RAPIDAPI_KEY}} with environment variable
    const headers: Record<string, string> = { ...options.headers };
    for (const key in headers) {
      if (headers[key] === '{{RAPIDAPI_KEY}}') {
        headers[key] = process.env.RAPIDAPI_KEY || '';
      }
    }

    const fetchOptions: RequestInit = {
      method,
      headers
    };

    if (body.body && method !== 'GET' && method !== 'HEAD') {
      fetchOptions.body = typeof body.body === 'string' ? body.body : JSON.stringify(body.body);
    }

    const response = await fetch(finalTargetUrl, fetchOptions);
    const data = await response.text();

    return new Response(data, {
      status: response.status,
      headers: {
        'Content-Type': response.headers.get('content-type') || 'application/json',
        'Access-Control-Allow-Origin': '*',
      }
    });

  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), { 
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      }
    });
  }
};
