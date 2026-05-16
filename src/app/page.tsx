import { FadeIn } from "@/components/animations/fade-in";
import { GlassCard } from "@/components/shared/glass-card";
import { GradientBadge } from "@/components/shared/gradient-badge";
import { SectionHeading } from "@/components/shared/section-heading";
import { Spotlight } from "@/components/shared/spotlight";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="animated-bg relative min-h-screen overflow-hidden">
      <Spotlight />

      <div className="container-width py-32">
        <FadeIn>
          <GradientBadge>
            AI SaaS Platform
          </GradientBadge>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mt-6">
            <SectionHeading
              title="The Future of AI Productivity Starts Here."
              description="Modern AI SaaS dashboard with futuristic experience and premium interactions."
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-10 flex gap-4">
            <Button variant="premium" size="lg">
              Get Started
            </Button>

            <Button
              variant="outline"
              size="lg"
            >
              Live Preview
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <GlassCard className="mt-20 h-[400px]">
            <div className="flex h-full items-center justify-center text-zinc-500">
              Dashboard Preview
            </div>
          </GlassCard>
        </FadeIn>
      </div>
    </main>
  );
}