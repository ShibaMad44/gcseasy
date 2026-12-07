// Every /maths/... address is a page of the english-literature mini-site: serve its one HTML shell and let the page show the right view.
export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (/\.[a-z0-9]+$/i.test(url.pathname) && !url.pathname.endsWith("/index.html")) return next();
  let target = new URL("/english-literature", url);
  let res = await env.ASSETS.fetch(new Request(target, { method: "GET", headers: request.headers }));
  for (let i = 0; i < 3 && res.status >= 300 && res.status < 400 && res.headers.get("Location"); i++) {
    target = new URL(res.headers.get("Location"), target);
    res = await env.ASSETS.fetch(new Request(target, { method: "GET", headers: request.headers }));
  }
  const h = new Headers(res.headers);
  h.set("Content-Type", "text/html; charset=utf-8");
  h.set("Cache-Control", "no-cache");
  return new Response(res.body, { status: res.ok ? 200 : res.status, headers: h });
}
