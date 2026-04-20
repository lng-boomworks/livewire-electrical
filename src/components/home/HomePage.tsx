import { Navbar } from "../Navbar";
import { Footer } from "../Footer";
import { HomeHero } from "./HomeHero";
import { Services } from "./Services";
import { Reviews } from "./Reviews";
import { FinalCTA } from "./FinalCTA";

interface HomePageProps {
  heroHeading?: string;
  heroSubheading?: string;
  heroCtaText?: string;
  heroCtaUrl?: string;
  ctaHeading?: string;
  ctaText?: string;
}

export function HomePage(props: HomePageProps) {
  return (
    <>
      <Navbar />
      <main className="pt-[80px]">
        <HomeHero
          heading={props.heroHeading}
          subheading={props.heroSubheading}
          ctaText={props.heroCtaText}
          ctaUrl={props.heroCtaUrl}
        />
        <Services />
        <Reviews />
        <FinalCTA
          heading={props.ctaHeading}
          text={props.ctaText}
        />
      </main>
      <Footer />
    </>
  );
}
