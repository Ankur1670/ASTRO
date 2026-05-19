import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/main";

import { hotelTravelData } from "@/data/main"
import HotelTravelContent from "@/components/HotelTravelContent"

export default function Hoteltravel() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      <HotelTravelContent data={hotelTravelData} />
    </>
  );
}
