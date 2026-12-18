import { RestaurantFooter } from "@frontend/components/common/RestaurantFooter";
import { RestaurantNavbar } from "@frontend/components/common/RestaurantNavbar";
import { CinematicQrIntro } from "@frontend/features/customer/components/CinematicQrIntro";
import { ExperienceSection } from "@frontend/features/customer/sections/ExperienceSection";
import { FeaturedDishesSection } from "@frontend/features/customer/sections/FeaturedDishesSection";
import { HeroSection } from "@frontend/features/customer/sections/HeroSection";
import { StorySection } from "@frontend/features/customer/sections/StorySection";

export default function HomePage() {
  return (
    <>
      <CinematicQrIntro />
      <RestaurantNavbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturedDishesSection />
        <StorySection />
        <ExperienceSection />
      </main>
      <RestaurantFooter />
    </>
  );
}
