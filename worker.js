// 可选的中转（Cloudflare Workers 免费版）。
// 只有在「网页直接调用 AI 被浏览器拦截（CORS 错误）」时才需要部署它。
// 它只转发到下面列出的 AI 服务，不会变成谁都能用的公共代理。
const ALLOWED = ['open.bigmodel.cn', 'api.deepseek.com'];

export default {
  async fetch(request) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    const target = new URL(request.url).searchParams.get('target');
    let host = '';
    try { host = new URL(target).hostname; } catch (e) {}
    if (request.method !== 'POST' || !ALLOWED.includes(host)) {
      return new Response('Not allowed', { status: 403, headers: cors });
    }
    const upstream = await fetch(target, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': request.headers.get('Authorization') || '',
      },
      body: await request.text(),
    });
    const out = new Response(upstream.body, upstream);
    Object.entries(cors).forEach(([k, v]) => out.headers.set(k, v));
    return out;
  },
};
