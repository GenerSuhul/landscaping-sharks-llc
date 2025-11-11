import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Users, Award, ArrowRight, CheckCircle2, Leaf, Droplets, TreeDeciduous } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('/beautiful-lush-green-lawn-landscape-garden-sunny-d.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10 py-24 sm:py-32">
          <div className="max-w-3xl">
            <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white uppercase tracking-wide mb-6 animate-fade-in-up text-balance leading-tight ">
              Quality and care — everywhere.
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 animate-fade-in-up [animation-delay:200ms] leading-relaxed">
              We transform outdoor spaces into stunning, functional landscapes across Denver, CO.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up [animation-delay:400ms]">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-heading font-semibold text-base sm:text-lg uppercase tracking-wide shadow-xl hover:shadow-2xl transition-all h-12 sm:h-14 px-6 sm:px-8"
                >
                  Get a Free Quote
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link href="/services">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-foreground font-heading font-semibold text-base sm:text-lg uppercase tracking-wide h-12 sm:h-14 px-6 sm:px-8 transition-all bg-transparent"
                >
                  View Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Cards Section */}
      <section className="py-12 sm:py-16 bg-white relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Shield,
                title: "Fully Insured",
                description: "Complete protection and peace of mind for every project",
              },
              {
                icon: Users,
                title: "Professional Team",
                description: "Experienced experts dedicated to excellence",
              },
              {
                icon: Award,
                title: "Satisfaction Guaranteed",
                description: "We stand behind our work with a quality promise",
              },
            ].map((value, index) => (
              <Card
                key={index}
                className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-scale-in bg-gradient-to-br from-white to-accent"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-4 sm:p-6 text-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                    <value.icon size={28} className="text-white sm:w-8 sm:h-8" />
                  </div>
                  <h3 className="font-heading font-bold text-lg sm:text-xl mb-2 text-foreground uppercase tracking-wide">
                    {value.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 sm:py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl mb-4 text-foreground uppercase tracking-wide">
              Our Services
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed px-4">
              Comprehensive landscaping solutions tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {[
              {
                icon: Leaf,
                title: "Lawn Care & Maintenance",
                description: "Keep your lawn pristine year-round with professional care",
              },
              {
                icon: Droplets,
                title: "Irrigation Systems",
                description: "Efficient watering solutions for healthy landscapes",
              },
              {
                icon: TreeDeciduous,
                title: "Tree Trimming & Removal",
                description: "Expert tree services for safety and aesthetics",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group bg-white"
              >
                <CardContent className="p-4 sm:p-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 mb-3 sm:mb-4 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <service.icon size={24} className="text-white sm:w-7 sm:h-7" />
                  </div>
                  <h3 className="font-heading font-bold text-lg sm:text-xl mb-2 text-foreground">{service.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <Link
                    href="/services"
                    className="text-primary hover:text-secondary font-semibold inline-flex items-center gap-2 transition-colors text-sm sm:text-base"
                  >
                    Learn More <ArrowRight size={16} />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/services">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-heading font-semibold uppercase tracking-wide shadow-lg h-12 sm:h-14 px-6 sm:px-8"
              >
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 text-foreground uppercase tracking-wide">
                Why Choose Us?
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
                With years of experience serving Denver, we deliver exceptional landscaping services that exceed
                expectations.
              </p>
              <div className="space-y-3 sm:space-y-4">
                {[
                  "Licensed and fully insured professionals",
                  "High-quality materials and equipment",
                  "Competitive pricing with free quotes",
                  "Exceptional customer service",
                  "Satisfaction guaranteed on every project",
                ].map((point, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-0.5 sm:w-6 sm:h-6" />
                    <p className="text-sm sm:text-base text-foreground leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>
              <Link href="/about">
                <Button
                  size="lg"
                  className="mt-6 sm:mt-8 w-full sm:w-auto bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-heading font-semibold uppercase tracking-wide h-12 sm:h-14 px-6 sm:px-8"
                >
                  Learn More About Us
                </Button>
              </Link>
            </div>
            <div className="relative order-first lg:order-last">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/professional-landscaping-team-working-on-beautiful.jpg"
                  alt="Professional landscaping team"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-primary to-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{ backgroundImage: 'url("/grass-texture-pattern.jpg")', backgroundSize: "cover" }}
          />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 uppercase tracking-wide">
            Ready to Transform Your Outdoor Space?
          </h2>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-4">
            Get your free quote today and discover why Denver trusts Landscaping Sharks
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 font-heading font-semibold text-base sm:text-lg uppercase tracking-wide shadow-xl h-12 sm:h-14 px-6 sm:px-8"
            >
              Get Started Now
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
