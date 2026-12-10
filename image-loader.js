// Custom next/image loader.
//
// next.config.mjs previously used `images.unoptimized: true` so next/image
// would render a direct static URL instead of routing every image through
// Next's /_next/image optimization endpoint -- on opennextjs-cloudflare
// that endpoint is a Worker function, so every request (even for an
// already-optimized file) paid a function-invocation cost. That trade-off
// was correct, but it had a real side effect: `unoptimized: true` also
// disables next/image's responsive srcset generation entirely, so every
// viewport -- including the mobile viewport Lighthouse tests -- downloaded
// the same full-size master image. That was the dominant cause behind
// PageSpeed's "Improve image delivery" finding.
//
// A custom loader (this file) gets both properties at once: like
// `unoptimized`, it never goes through /_next/image or any Worker function
// -- Next just uses whatever plain static URL this function returns,
// directly. But because it's called once per responsive breakpoint
// (next.config.mjs's `images.deviceSizes`), it CAN return a different,
// smaller, pre-generated file for narrow viewports, giving real
// srcset-driven responsive delivery without any optimization endpoint.
//
// For every image NOT listed in MOBILE_VARIANTS below, this returns `src`
// completely unchanged -- i.e. identical behavior to today for the entire
// rest of the site. Nothing here can affect any image's correctness; it
// only ever substitutes a smaller file of the SAME image for a narrower
// viewport, for the specific sources opted in below. Deliberately a plain
// lookup table (not a naming convention/regex) so a reviewer can see
// exactly which files are affected and verify each "-mobile" sibling
// exists in public/ before adding an entry.
const MOBILE_VARIANTS = {
  "/home/herob.webp": "/home/herob-mobile.webp",
  "/home/hero1.webp": "/home/hero1-mobile.webp",
  // FourTowersSection.jsx (priority, 100vw on mobile up to 1280px desktop)
  // and HomeGallery.jsx's Swiper slides (same 100vw pattern, first slide
  // eager/priority) -- same oversized-on-mobile issue as the hero images
  // above, just below the size threshold that first inventory pass used.
  "/projects/satavahana.webp": "/projects/satavahana-mobile.webp",
  "/home/rd1.webp": "/home/rd1-mobile.webp",
  "/home/rd2.webp": "/home/rd2-mobile.webp",
  "/home/rd3.webp": "/home/rd3-mobile.webp",
  "/home/rd4.webp": "/home/rd4-mobile.webp",
  "/home/rd5.webp": "/home/rd5-mobile.webp",
  "/home/rd6.webp": "/home/rd6-mobile.webp",
  "/home/rd7.webp": "/home/rd7-mobile.webp",
  "/home/rd8.webp": "/home/rd8-mobile.webp",
  // gl1/gl3/gl4, lf1/lf2/lf3, ab1, S1/S2: small grid-card images, but each
  // is ALSO used somewhere at a genuinely large desktop size -- gl1/gl3/gl4
  // in Gallery/GalleryLightbox.jsx's full-screen viewer (900px CSS) and
  // S1/S2 in Projects/FloorPlans.jsx (900px CSS) -- so unlike the hero/rd
  // images above, the master files themselves are NOT oversized and must
  // stay full-resolution for those contexts. Only mobile viewports (where
  // every usage caps out around the dimensions below) get the smaller file.
  "/home/gl1.webp": "/home/gl1-mobile.webp",
  "/home/gl3.webp": "/home/gl3-mobile.webp",
  "/home/gl4.webp": "/home/gl4-mobile.webp",
  "/lifestyle/lf1.webp": "/lifestyle/lf1-mobile.webp",
  "/lifestyle/lf2.webp": "/lifestyle/lf2-mobile.webp",
  "/lifestyle/lf3.webp": "/lifestyle/lf3-mobile.webp",
  "/home/ab1.webp": "/home/ab1-mobile.webp",
  "/projects/S1.webp": "/projects/S1-mobile.webp",
  "/projects/S2.webp": "/projects/S2-mobile.webp",
};

// Tailwind's `lg` breakpoint (1024px) is where these components switch to
// their full-width desktop layout (see Hero.jsx / PageBanner.jsx) -- below
// it, the mobile-sized file is always pixel-equivalent to the real
// rendered size, never blurrier.
const MOBILE_MAX_WIDTH = 1080;

export default function imageLoader({ src, width }) {
  const mobileSrc = MOBILE_VARIANTS[src];
  if (mobileSrc && width <= MOBILE_MAX_WIDTH) {
    return mobileSrc;
  }
  return src;
}
