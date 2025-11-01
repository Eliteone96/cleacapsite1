import Image from "next/image"
import {
  CheckCircle2,
  FileText,
  Search,
  DollarSign,
  Clock,
  Shield,
  Users,
  TrendingUp,
  Award,
  Zap,
  Calendar,
} from "lucide-react"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="flex items-center justify-center px-4 py-12 md:py-16">
        <div className="max-w-2xl w-full text-center space-y-8">
          {/* Logo */}
          <div className="flex justify-center my-[-50px]">
            <Image
              src="/clearcap-logo-full.png"
              alt="ClearCap"
              width={240}
              height={80}
              className="w-48 md:w-60"
              priority
            />
          </div>

          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="rounded-full bg-primary/10 p-6">
              <CheckCircle2 className="w-16 h-16 text-primary" />
            </div>
          </div>

          {/* Success Message */}
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Application Submitted Successfully!
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto">
              Thank you for submitting your business overview and funding objectives. Our underwriting team is now
              reviewing your information to determine eligibility and alignment within ClearCap's capital framework.
            </p>
          </div>

          <div className="flex justify-center pt-4 pr-0 mx-0 border-0">
            
          </div>

          
        </div>
      </div>

      {/* How It Works Section */}
      <section className="py-16 md:py-24 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg">
              Three simple steps to secure the capital your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Step 1 */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  01
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-foreground">Capital Review</h3>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Submit a brief overview of your business, financials, and funding objectives. Our underwriting team
                assesses your requirements and determines eligibility within our capital framework.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  02
                </div>
                <div className="flex items-center gap-2">
                  <Search className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-foreground">Structured Offer</h3>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                We allocate the most suitable capital partners under the ClearCap umbrella and structure tailored
                lending terms aligned with your growth strategy.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  03
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-foreground">Capital Deployment</h3>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Receive approved funding options within seven days. Once accepted, capital is deployed directly from our
                network — fast, confidential, and with no intermediary fees.
              </p>
            </div>
          </div>

          <p className="text-center text-muted-foreground text-sm">
            If we can't deliver viable options, you simply move forward — no fees, no obligation.
          </p>
        </div>
      </section>

      {/* Why Choose ClearCap Section */}
      <section className="py-16 md:py-24 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose ClearCap</h2>
            <p className="text-muted-foreground text-lg">
              A private lending group providing structured capital with speed, discretion, and certainty.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Benefit 1 */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-3">
                <Clock className="w-6 h-6 text-primary" />
                <h3 className="font-semibold text-foreground">Expedited Capital Deployment</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Approved facilities can be executed and funded within 48 hours of final documentation.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-primary" />
                <h3 className="font-semibold text-foreground">No Upfront Costs or Obligations</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                ClearCap bears the cost of assessment. You proceed only once capital terms are confirmed and accepted.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6 text-primary" />
                <h3 className="font-semibold text-foreground">Controlled Lender Network</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Capital is deployed exclusively through our internal network of institutional and private lenders
                operating under the ClearCap umbrella.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-primary" />
                <h3 className="font-semibold text-foreground">Competitive Structures</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                We leverage lender competition with our network to deliver the most favourable rates and terms available
                in market.
              </p>
            </div>

            {/* Benefit 5 */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-primary" />
                <h3 className="font-semibold text-foreground">Specialist Underwriting Team</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Our experienced funding specialists oversee every stage — from assessment to execution — ensuring
                precision and alignment with your objectives.
              </p>
            </div>

            {/* Benefit 6 */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-3">
                <Zap className="w-6 h-6 text-primary" />
                <h3 className="font-semibold text-foreground">Rapid Indicative Assessment</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Most submissions receive an initial review and indicative terms within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16 px-4 bg-background md:py-40 my-0">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-primary text-primary-foreground rounded-2xl py-12 px-6 border-0 md:py-3.5 md:px-12">
            <div className="grid md:grid-cols-3 gap-12 md:gap-8">
              <div className="text-center space-y-3">
                <div className="font-bold tracking-tight text-4xl">$165M+</div>
                <div className="text-base text-primary-foreground/90 font-medium md:text-base">Capital Deployed</div>
              </div>
              <div className="text-center space-y-3">
                <div className="font-bold tracking-tight text-4xl">1,250+</div>
                <div className="text-primary-foreground/90 font-medium text-base">Businesses Funded</div>
              </div>
              <div className="text-center space-y-3">
                <div className="font-bold tracking-tight text-4xl">98%</div>
                <div className="text-base text-primary-foreground/90 font-medium md:text-base">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
