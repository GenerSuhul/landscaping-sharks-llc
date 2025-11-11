import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Heart, Award, Users, Clock } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Integrity",
    description: "We conduct business with honesty, transparency, and ethical practices in every interaction.",
  },
  {
    icon: Award,
    title: "Quality",
    description: "Excellence is our standard. We use premium materials and expert techniques on every project.",
  },
  {
    icon: Clock,
    title: "Punctuality",
    description: "We respect your time and complete projects on schedule without compromising quality.",
  },
  {
    icon: Users,
    title: "Customer Satisfaction",
    description: "Your happiness is our success. We go above and beyond to exceed expectations.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-accent to-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-5xl md:text-6xl mb-6 text-foreground uppercase tracking-wide animate-fade-in-up">
            About Us
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in-up [animation-delay:200ms]">
            Passionate about creating beautiful outdoor spaces that enhance your property and lifestyle
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/placeholder.svg?height=600&width=800"
                  alt="Landscaping Sharks team at work"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-gradient-to-br from-primary to-secondary rounded-2xl -z-10 blur-3xl opacity-30" />
            </div>
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                  <Target size={32} className="text-white" />
                </div>
                <h2 className="font-heading font-bold text-4xl text-foreground uppercase tracking-wide">Our Mission</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                At Landscaping Sharks LLC, our mission is simple yet powerful:{" "}
                <span className="text-foreground font-semibold">deliver quality and care in every project</span>. We
                believe that exceptional landscaping goes beyond aesthetics—it's about creating functional, sustainable
                outdoor spaces that improve your quality of life.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Since our founding, we've built our reputation on reliability, craftsmanship, and customer satisfaction.
                Every team member is committed to excellence, ensuring that your outdoor space receives the attention
                and expertise it deserves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                  <Eye size={32} className="text-white" />
                </div>
                <h2 className="font-heading font-bold text-4xl text-foreground uppercase tracking-wide">Our Vision</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                <span className="text-foreground font-semibold">To be Colorado's most trusted landscaping company</span>
                —that's our vision. We're not just building landscapes; we're building relationships and a reputation
                that speaks for itself.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We envision a future where every property in Denver benefits from professional, sustainable landscaping
                that enhances property value, conserves resources, and creates beautiful outdoor living spaces for
                families and businesses to enjoy.
              </p>
            </div>
            <div className="relative order-1 lg:order-2">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/placeholder.svg?height=600&width=800"
                  alt="Beautiful Colorado landscape"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-gradient-to-br from-secondary to-primary rounded-2xl -z-10 blur-3xl opacity-30" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4 text-foreground uppercase tracking-wide">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white group"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <value.icon size={32} className="text-white" />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-3 text-foreground uppercase tracking-wide">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-8 text-center uppercase tracking-wide">
              Why Denver Chooses Us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-5xl font-heading font-bold mb-2">500+</div>
                <p className="text-lg">Projects Completed</p>
              </div>
              <div>
                <div className="text-5xl font-heading font-bold mb-2">100%</div>
                <p className="text-lg">Satisfaction Rate</p>
              </div>
              <div>
                <div className="text-5xl font-heading font-bold mb-2">10+</div>
                <p className="text-lg">Years Experience</p>
              </div>
            </div>
            <p className="text-center text-lg mt-8 leading-relaxed">
              Licensed, insured, and committed to excellence in every project
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
