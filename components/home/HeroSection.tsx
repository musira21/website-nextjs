import HeroContentBlock from "@/components/home/HeroContentBlock";
import HeroProfile from "@/components/home/HeroProfile";
import HeroQuickNav from "@/components/home/HeroQuickNav";
import "./hero.css";

export default function HeroSection() {
  return (
    <>
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-background" aria-hidden="true">
          <div className="hero-background-gradient" />
          <div className="hero-background-grid" />
        </div>

        <div className="container position-relative">
          <div className="row align-items-center g-5 py-4 py-lg-5">
            <div className="col-lg-5">
              <HeroProfile />
            </div>
            <div className="col-lg-7">
              <HeroContentBlock />
            </div>
          </div>
        </div>
      </section>

      <HeroQuickNav />
    </>
  );
}
