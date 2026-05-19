import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/main";
import { chargebackPolicyData } from "@/data/main";
import ChargebackPolicyContent from "@/components/ChargebackPolicyContent";

export default function ChargebackPolicy() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      <ChargebackPolicyContent data={chargebackPolicyData} />
    </>
  );
}
