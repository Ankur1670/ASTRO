import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/main";

import RegistrationContent from "@/components/RegistrationContent";
import { registrationPageData } from "@/data/main";
export default function Registration() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      <RegistrationContent data={registrationPageData} />
    </>
  );
}
