import type { FC } from "react";
import isActiveOffer from "@utils/IsActiveOffer";
import { OFFERS_DATES } from "@utils/constants";
import ChristmasBanner from "@components/shared/Banners/ChristmasBanner/ChristmasBanner";
import NewYearBanner from "@components/shared/Banners/NewYearBanner/NewYearBanner";
import ValentineBanner from "@components/shared/Banners/ValentineBanner/ValentineBanner";
import HomeBanner from "@components/Home/HomeBanner/HomeBanner";
import SacredMoment from "@components/Home/SacredMoment/SacredMoment";
import MassageCarousel from "@components/Home/MassageCarousel/MassageCarousel";
import OpinionCarousel from "@components/Home/OpinionCarousel/OpinionCarousel";
import HomeRequest from "@components/Home/HomeRequest/HomeRequest";

const Home: FC = () => {
  const showChristmas = isActiveOffer(OFFERS_DATES.christmas);
  const showNewYear = isActiveOffer(OFFERS_DATES.newYear);
  const showValentine = isActiveOffer(OFFERS_DATES.valentine);

  return (
    <section className="home">
      {showChristmas && <ChristmasBanner />}
      {showNewYear && <NewYearBanner />}
      {showValentine && <ValentineBanner />}
      <HomeBanner />
      <SacredMoment />
      <MassageCarousel />
      <OpinionCarousel />
      <HomeRequest />
    </section>
  );
};

export default Home;
