import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/main";

import { contactPageData } from "@/data/main"
import ContactContent from "@/components/ContactContent"

export default function Contact() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      <ContactContent data={contactPageData} />
    </>
  );
}
