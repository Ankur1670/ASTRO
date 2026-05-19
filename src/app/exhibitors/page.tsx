import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/main";

import { exhibitorPageData } from "@/data/main"
import ExhibitorContent from "@/components/ExhibitorContent"

export default function Groupregistration() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      <ExhibitorContent data={exhibitorPageData} />
    </>
  );
}
