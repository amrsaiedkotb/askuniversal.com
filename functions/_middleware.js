// Send visitors and search engines from the default Cloudflare Pages address
// (askuniversal-com.pages.dev) to the official domain, so Google keeps one copy only.
// Branch previews (<branch>.askuniversal-com.pages.dev) are left alone.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === 'askuniversal-com.pages.dev') {
    url.hostname = 'www.askuniversal.com';
    url.protocol = 'https:';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
