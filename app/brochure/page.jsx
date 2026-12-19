// const driveFileUrl =
//   "https://drive.google.com/file/d/1Bb2TYSFmkiotJNHCsUqkYjd81vgD-7s7/view?usp=drive_link";
// const drivePreviewUrl =
//   "https://drive.google.com/file/d/1Bb2TYSFmkiotJNHCsUqkYjd81vgD-7s7/preview";
const driveFileUrl =
  "https://drive.google.com/file/d/1-vC4nYrmlxRiIp2eotoYMREKoRpXAgby/view?usp=drive_link";
const drivePreviewUrl =
  "https://drive.google.com/file/d/1-vC4nYrmlxRiIp2eotoYMREKoRpXAgby/preview";
export const metadata = {
  title: "Monarch Project Brochure",
  description: "View the Monarch project brochure.",
  alternates: { canonical: "https://livingatmonarch.com/brochure" },
};
export default function BrochurePage() {
  return (
    <main className="min-h-screen bg-[#f6f4f1] px-4 pt-32 pb-6 sm:px-6 sm:pt-36 sm:pb-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-5 flex flex-col gap-4 sm:mb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <a href="/" className="text-sm font-semibold text-primary hover:underline">
              Monarch
            </a>
            <h1 className="mt-2 text-2xl font-semibold text-[#242424] sm:text-3xl">
              Monarch Project Brochure
            </h1>
            <p className="mt-1 text-sm text-[#666]">
              Explore the Monarch project brochure below.
            </p>
          </div>
          <a
            href={driveFileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Open brochure
          </a>
        </header>

        <section className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm">
          <iframe
            title="Monarch brochure"
            src={drivePreviewUrl}
            className="h-[75vh] min-h-[520px] w-full border-0"
            allow="autoplay"
          />
        </section>
      </div>
    </main>
  );
}
