import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay flex flex-col bg-background">
      <Navigation />
      
      <div className="flex-1 pt-32 lg:pt-48 pb-24">
        <div className="max-w-[600px] mx-auto px-6 lg:px-12 border border-foreground/10 p-8 lg:p-12 rounded-2xl bg-background/50 backdrop-blur-sm">
          <div className="mb-10">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-4 uppercase tracking-widest">
              Contact
            </span>
            <h1 className="text-4xl md:text-5xl font-display tracking-tight mb-4">
              Get in touch
            </h1>
            <p className="text-muted-foreground">
              Interested in using ArcenPay? Fill out the form below or email us directly at <a href="mailto:hello@arcenpay.com" className="text-foreground underline underline-offset-4">hello@arcenpay.com</a>.
            </p>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-sm font-medium">First Name</label>
                <input id="firstName" type="text" className="w-full h-12 px-4 rounded-lg border border-foreground/10 bg-background focus:outline-none focus:ring-1 focus:ring-foreground transition-all" placeholder="John" />
              </div>
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-sm font-medium">Last Name</label>
                <input id="lastName" type="text" className="w-full h-12 px-4 rounded-lg border border-foreground/10 bg-background focus:outline-none focus:ring-1 focus:ring-foreground transition-all" placeholder="Doe" />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Work Email</label>
              <input id="email" type="email" className="w-full h-12 px-4 rounded-lg border border-foreground/10 bg-background focus:outline-none focus:ring-1 focus:ring-foreground transition-all" placeholder="john@company.com" />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">Message</label>
              <textarea id="message" rows={4} className="w-full p-4 rounded-lg border border-foreground/10 bg-background focus:outline-none focus:ring-1 focus:ring-foreground transition-all resize-none" placeholder="How can we help you..."></textarea>
            </div>

            <Button className="w-full h-12 text-base font-medium rounded-lg bg-foreground text-background hover:opacity-90 transition-opacity">
              Send Message
            </Button>
          </form>

        </div>
      </div>

      <FooterSection />
    </main>
  );
}
