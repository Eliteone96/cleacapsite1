import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Header */}
      <header className="container mx-auto py-[-] py-[-] py-[-] py-[-0] px-48 my-[-15px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">{/* Logo moved to hero section */}</div>
        </div>
      </header>

      {/* Hero Content */}
      <div className="container mx-auto bg-background text-background my-0 pt-2 pb-1 md:pt-20 md:pb-20 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex justify-center mt-0 md:mt-[-120px] mb-[-40px]">
            <Image
              src="/clearcap-logo-full.png"
              alt="ClearCap"
              width={280}
              height={70}
              className="w-40 h-auto md:w-[280px] py-0"
              priority
            />
          </div>

          <h1 className="mb-4 text-2xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
            <span className="block whitespace-nowrap py-[-0px] py-[-30px] py-[-0px] py-0 mx-0 my-0">
              We will fund you <span className="inline-block bg-primary/20 px-2 py-1 rounded mx-1">$10k to $5m+</span>
            </span>
            <span className="block mt-2">
              <span className="inline-block bg-primary/20 px-2 py-1 rounded mx-1">within 48 hours or less</span>
            </span>
            <span className="block mt-2">using our private lender network — with only one simple requirement.</span>
          </h1>
        </div>

        <div className="mx-auto max-w-4xl mt-11 px-2 md:px-14">
          <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-card shadow-xl">
            <div
              dangerouslySetInnerHTML={{
                __html: `
                  <style>
                    wistia-player[media-id='sah9bjihrd']:not(:defined) { 
                      background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/sah9bjihrd/swatch'); 
                      display: block; 
                      filter: blur(5px); 
                      padding-top: 56.25%; 
                    }
                  </style>
                  <wistia-player media-id="sah9bjihrd" aspect="1.7777777777777777"></wistia-player>
                `,
              }}
            />
          </div>
        </div>

        <div className="mx-auto max-w-4xl text-center mt-6">
          <div className="flex items-center justify-center">
            <Button
              size="lg"
              className="h-11 px-6 w-full max-w-[280px] md:h-16 md:px-16 md:w-80 md:max-w-none group tracking-normal font-medium mx-0 my-0 text-2xl"
              data-tf-popup="IRzdNOXe"
              data-tf-iframe-props="title=ClearCap Application"
              data-tf-medium="snippet"
            >
              SUBMIT APPLICATION
            </Button>
          </div>

          <p className="mt-4 text-[11px] md:text-sm text-muted-foreground">
            Confidential Assessment • No Upfront Fees • Funding Within 48 Hours or Less
          </p>
        </div>
      </div>
    </section>
  )
}
