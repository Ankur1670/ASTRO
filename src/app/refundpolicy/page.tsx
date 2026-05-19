import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/main";
import { refundPolicyData } from "@/data/main";
import RefundPolicyContent from "@/components/RefundPolicyContent";

export default function RefundPolicy() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      <RefundPolicyContent data={refundPolicyData} />
    </>
  );
}
