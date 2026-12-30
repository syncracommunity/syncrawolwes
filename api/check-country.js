export const config = { runtime: 'edge' };

export default async function handler(req) {
  const country = req.geo?.country || req.headers.get('x-vercel-ip-country') || 'UNKNOWN';
  return new Response(JSON.stringify({ country }), {
    headers: { 'content-type': 'application/json' }
  });
}
