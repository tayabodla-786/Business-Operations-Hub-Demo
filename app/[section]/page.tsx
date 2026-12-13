import ArvikApp from "@/components/arvik-app";
import { Suspense } from "react";

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  return (
    <Suspense fallback={<div className="page-loading">Loading ARVIK...</div>}>
      <SectionContent params={params} />
    </Suspense>
  );
}

async function SectionContent({params}:{params:Promise<{section:string}>}) {
  const { section } = await params;
  return <ArvikApp initialSection={section} />;
}
