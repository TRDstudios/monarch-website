// Sends the brochure email by proxying to the Nurexify backend
// (nurexify-infra-be)'s POST /api/storefront/sendBrochureEmail, instead
// of sending SMTP directly from this Cloudflare Worker.
//
// History, for whoever touches this next: this route used to send SMTP
// itself, via nodemailer, then worker-mailer, then a hand-written client
// on Cloudflare's native `cloudflare:sockets` TCP API. All three hit the
// same wall in the end: Cloudflare Workers' raw TCP `connect()` requires
// a Workers Paid plan and is proxied/restricted even then -- production
// testing confirmed the exact failure ("proxy request failed: cannot
// connect to the specified address") that no SMTP client, however
// correctly written, can get past from inside a Worker on this account.
//
// The working pattern already proven elsewhere in this portfolio
// (irarealty_next) is to never attempt SMTP from the Worker at all: the
// storefront site calls a backend API over plain HTTPS (`fetch()`,
// which Workers can always do regardless of plan), and a normal Node
// server -- not subject to any of Workers' socket restrictions --
// does the actual SMTP send. nurexify-infra-be's
// modules/cms/storefront/brochure-mailer.js is that sender, exposed at
// POST /api/storefront/sendBrochureEmail -- it sends using THIS site's
// own client SMTP integration (Settings -> Integrations -> SMTP on the
// Nurexify side), resolved from the same static site-identification
// token below, not a separate mailbox or env vars.
export const runtime = "nodejs";

const brochureUrl = "https://livingatmonarch.com/brochure";

// Same base URL + static site-identification header every other
// nurexify-infra-be call from this app uses (see utils/axios.js) --
// kept as a plain fetch here rather than importing that axios instance,
// since this is the only backend call made from inside a route handler.
const backendBaseUrl =
  process.env.NEXT_PUBLIC_CMS_URL || process.env.NEXT_PUBLIC_API_URL || "";
const backendAuthToken = "0cf0e9e38b7abcfdf2294f662d2e4169";

export async function POST(request) {
  let input;
  try {
    input = await request.json();
  } catch {
    return Response.json({ message: "Invalid request body" }, { status: 400 });
  }

  const name = typeof input?.name === "string" ? input.name.trim() : "";
  const email = typeof input?.email === "string" ? input.email.trim() : "";
  const phone = typeof input?.phone === "string" ? input.phone.trim() : "";

  if (!name || !email || !phone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json(
      { message: "Please provide a valid name, email, and phone number." },
      { status: 400 }
    );
  }

  if (!backendBaseUrl) {
    console.error("Brochure email: NEXT_PUBLIC_CMS_URL/NEXT_PUBLIC_API_URL not configured");
    return Response.json(
      { message: "Email delivery is not configured." },
      { status: 503 }
    );
  }

  try {
    const backendResponse = await fetch(
      new URL("/api/storefront/sendBrochureEmail", backendBaseUrl),
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authentication: backendAuthToken,
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          brochure_url: brochureUrl,
          project_name: "Monarch",
        }),
      }
    );

    const data = await backendResponse.json().catch(() => ({}));

    if (!backendResponse.ok) {
      // The backend already returns the same
      // "... (BROCHURE_SMTP_<code>)" diagnostic message shape this route
      // used to produce itself, so existing frontend error handling
      // keeps working unchanged.
      console.error("Brochure email delivery failed (backend)", {
        status: backendResponse.status,
        message: data?.message,
      });
      return Response.json(
        {
          message:
            data?.message ||
            "Unable to send the brochure email. Please try again later. (BROCHURE_BACKEND_ERROR)",
        },
        { status: 502 }
      );
    }

    return Response.json({
      message: data?.message || "The brochure link has been sent to your email.",
    });
  } catch (error) {
    console.error("Brochure email delivery failed (network)", {
      message: error?.message,
    });
    return Response.json(
      {
        message:
          "Unable to send the brochure email. Please try again later. (BROCHURE_BACKEND_UNREACHABLE)",
      },
      { status: 502 }
    );
  }
}
