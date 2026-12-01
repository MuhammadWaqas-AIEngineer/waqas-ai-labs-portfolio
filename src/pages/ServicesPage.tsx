import PageMeta from "@/seo/PageMeta";
import Hero from "@/shared/sections/services-2/Section1";
import ServiceList from "@/shared/sections/index-2/Section4";
import Faq from "@/shared/sections/services-2/Section3";

export default function ServicesPage() {
  return (
    <>
      <PageMeta title="Services | Waqas AI Labs" />
      <Hero />
      <ServiceList />
      <Faq />
    </>
  );
}
