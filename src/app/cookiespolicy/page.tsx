import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/main";
import { cookiePolicyData } from "@/data/main";
import CookiePolicyContent from "@/components/CookiePolicyContent";

export default function Cookiespolicy() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      <CookiePolicyContent data={cookiePolicyData} />
    </>
  );
}