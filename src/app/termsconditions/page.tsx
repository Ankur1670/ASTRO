import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/main";
import { termsConditionsData } from "@/data/main";
import TermsConditionsContent from "@/components/TermsConditionsContent";

export default function Terms() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      <TermsConditionsContent data={termsConditionsData} />
    </>
  );
}
