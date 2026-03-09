import { HeroSection } from "@/components/hero-section"
import { ReferralForm } from "@/components/referral-form"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <ReferralForm />
      <Footer />
    </main>
  )
}
