import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/main";
import { privacyPolicyData } from "@/data/main";
import PrivacyPolicyContent from "@/components/PrivacyPolicyContent";

export default function PrivacyPolicy() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      <PrivacyPolicyContent data={privacyPolicyData} />
    </>
  );
}