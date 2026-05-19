import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/main";

import AboutIntro from "@/components/AboutIntro";
import { aboutSectionData } from "@/data/main";
export default function About() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      <AboutIntro data={aboutSectionData} />
    </>
  );
}
