import GuideSidebar from "@/components/layout/GuideSidebar";

export default function GuideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col lg:flex-row gap-10">
        <GuideSidebar />
        <div className="flex-1 min-w-0">
          <div className="bg-white rounded-2xl border border-border p-6 md:p-8">
            <div className="mdx-content">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
