// Google Search Console domain-verification file.
// Served from a route handler (not /public) because Cloudflare static assets
// 307-redirect any /*.html request to the extensionless URL, and Google's
// verifier needs a direct 200 at the exact .html path.
export const dynamic = "force-static";

export function GET() {
  return new Response("google-site-verification: googlecd15407ae5f16b45.html", {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
