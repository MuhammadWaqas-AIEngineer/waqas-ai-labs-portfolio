import PageMeta from "@/seo/PageMeta";
import Intro from "@/shared/sections/about-3/Section1";
import Process from "@/shared/sections/index-4/Section3";
import Skills from "@/shared/sections/about-3/Section6";

export default function AboutPage() {
  return (
    <>
      <PageMeta title="About Me | Waqas AI Labs" />
      <Intro />
      <Process />
      <Skills />
    </>
  );
}
