import { AboutSection } from "@/components/home/about-section";
import { ContactSection } from "@/components/home/contact-section";
import { EngineeringSection } from "@/components/home/engineering-section";
import { HeroSection } from "@/components/home/hero-section";
import { NowSection } from "@/components/home/now-section";
import { ProductsSection } from "@/components/home/products-section";
import { SelectedWorkSection } from "@/components/home/selected-work-section";
import { WritingSection } from "@/components/home/writing-section";
import { experienceEntries } from "@/content/experience/experience";
import { HOME_COLLECTION_LIMITS } from "@/lib/constants";
import {
  getFeaturedPaperNotes,
  getFeaturedProjects,
  getRecentBlogPosts,
} from "@/lib/content";

export default async function HomePage() {
  const [projects, papers, posts] = await Promise.all([
    getFeaturedProjects(HOME_COLLECTION_LIMITS.featuredProjects),
    getFeaturedPaperNotes(HOME_COLLECTION_LIMITS.featuredPapers),
    getRecentBlogPosts(HOME_COLLECTION_LIMITS.recentPosts),
  ]);

  return (
    <>
      <HeroSection />
      <SelectedWorkSection projects={projects} />
      <ProductsSection />
      <EngineeringSection experience={experienceEntries} />
      <NowSection />
      <WritingSection posts={posts} papers={papers} />
      <AboutSection />
      <ContactSection />
    </>
  );
}
