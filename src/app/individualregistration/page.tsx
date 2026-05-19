import PageBanner from "@/components/PageBanner";
import { exhibitorPageData, pageBannerData } from "@/data/main";

import { individualRegistrationData } from "@/data/main"
import IndividualRegistrationContent from "@/components/IndividualRegistrationContent"
import ExhibitorContent from "@/components/ExhibitorContent";

export default function Individualregistration() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      {/* <IndividualRegistrationContent data={individualRegistrationData} /> */}
      <ExhibitorContent data={exhibitorPageData} />

    </>
  );
}
