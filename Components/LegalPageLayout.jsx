import PageBanner from "@/Components/PageBanner";

export default function LegalPageLayout({ title, badge, lastUpdated, children }) {
  return (
    <main>
      <PageBanner title={title} badge={badge} bgImageMobile="/home/hero1-mobile.webp" />
      <section className="bg-white py-14 md:py-20">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-0">
          {lastUpdated && (
            <p className="text-[13px] text-[#767676] mb-10 tracking-wide">
              Last updated: {lastUpdated}
            </p>
          )}
          <div className="legal-content text-[#2B2B2B] text-base leading-[28px] space-y-6">
            {children}
          </div>
        </div>
      </section>
    </main>
  );
}
