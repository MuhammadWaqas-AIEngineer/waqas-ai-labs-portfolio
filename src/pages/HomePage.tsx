import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/index-4/Section1";
import Section2 from "@/shared/sections/index-4/Section2";
import SectionWork from "@/shared/sections/index-4/SectionWork";
import SectionCta from "@/shared/sections/index-4/SectionCta";

export default function HomePage() {
  return (
    <>
      <PageMeta
        title="Waqas AI Labs — Muhammad Waqas, AI Automation Engineer"
        description="n8n workflow automation, AI agents with MCP integrations, and Claude-powered MVPs by Muhammad Waqas."
      />
      <Section1 />
      <Section2 />
      <SectionWork />
      <SectionCta />
    </>
  );
}
