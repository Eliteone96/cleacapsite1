import Image from "next/image"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="pt-4 md:pt-32 bg-sidebar-accent my-[-80px] pb-3.5">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto py-10">
          <div className="mb-6 flex items-center gap-3">
            <Image
              src="/clearcap-text-logo.png"
              alt="ClearCap.io"
              width={200}
              height={60}
              className="w-auto py-0 mx-0 px-0 my-[-80px] h-56"
            />
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            This website and its content are provided for general informational purposes only and do not constitute
            financial, legal, or investment advice. All funding is subject to credit assessment, verification, and
            approval under ClearCap's lending criteria.
          </p>

          <p className="text-sm text-muted-foreground leading-relaxed mb-8">
            ClearCap is a private lending group and does not operate as a bank, broker, or employment agency. Funding
            timelines are indicative and may vary based on borrower eligibility, documentation, and market conditions.
          </p>

          {/* Footer links */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy
            </a>
            <span>|</span>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms of Service
            </a>
            <span>|</span>
            <a href="#" className="hover:text-foreground transition-colors">
              Contact Us
            </a>
          </div>

          {/* Copyright */}
          <div className="border-t border-border w-full pt-6">
            <p className="text-sm text-muted-foreground">© 2025 ClearCap LLC. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
