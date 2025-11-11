"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ name: "", email: "", phone: "", message: "" })
      }, 3000)
    }, 500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-12 sm:pb-16 bg-gradient-to-b from-accent to-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl mb-4 sm:mb-6 text-foreground uppercase tracking-wide animate-fade-in-up">
            Contact Us
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in-up [animation-delay:200ms] px-4">
            Ready to transform your outdoor space? Get in touch for a free consultation and quote
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-4 sm:space-y-6">
              <Card className="border-none shadow-lg bg-gradient-to-br from-primary to-secondary text-white">
                <CardContent className="p-5 sm:p-6">
                  <h3 className="font-heading font-bold text-xl sm:text-2xl mb-4 sm:mb-6 uppercase tracking-wide">
                    Get In Touch
                  </h3>
                  <div className="space-y-3 sm:space-y-4">
                    <a
                      href="tel:7202988860"
                      className="flex items-center gap-3 hover:opacity-80 transition-opacity group"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white/30 transition-colors flex-shrink-0">
                        <Phone size={18} className="sm:w-5 sm:h-5" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm opacity-90">Call Us</p>
                        <p className="font-semibold text-base sm:text-lg">(720) 298-8860</p>
                      </div>
                    </a>
                    <a
                      href="mailto:info@sharkscapes.com"
                      className="flex items-center gap-3 hover:opacity-80 transition-opacity group"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white/30 transition-colors flex-shrink-0">
                        <Mail size={18} className="sm:w-5 sm:h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm opacity-90">Email Us</p>
                        <p className="font-semibold text-sm sm:text-base break-all">info@sharkscapes.com</p>
                      </div>
                    </a>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin size={18} className="sm:w-5 sm:h-5" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm opacity-90">Location</p>
                        <p className="font-semibold text-sm sm:text-base">Denver, CO</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock size={18} className="sm:w-5 sm:h-5" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm opacity-90">Hours</p>
                        <p className="font-semibold text-sm sm:text-base">Mon-Sat: 8:00 AM – 6:00 PM</p>
                        <p className="font-semibold text-sm sm:text-base">Sun: Closed</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg bg-accent">
                <CardContent className="p-5 sm:p-6">
                  <h4 className="font-heading font-bold text-base sm:text-lg mb-3 text-foreground">Why Choose Us?</h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-primary flex-shrink-0 sm:w-4 sm:h-4" />
                      Free consultations and quotes
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-primary flex-shrink-0 sm:w-4 sm:h-4" />
                      Licensed and fully insured
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-primary flex-shrink-0 sm:w-4 sm:h-4" />
                      Professional team
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-primary flex-shrink-0 sm:w-4 sm:h-4" />
                      Quality guaranteed
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-none shadow-lg">
                <CardContent className="p-5 sm:p-6 lg:p-8">
                  <h3 className="font-heading font-bold text-2xl sm:text-3xl mb-4 sm:mb-6 text-foreground uppercase tracking-wide">
                    Request a Free Quote
                  </h3>

                  {submitted ? (
                    <div className="text-center py-8 sm:py-12 animate-scale-in">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle2 size={32} className="text-green-600 sm:w-10 sm:h-10" />
                      </div>
                      <h4 className="font-heading font-bold text-xl sm:text-2xl mb-2 text-foreground">Thank You!</h4>
                      <p className="text-sm sm:text-base text-muted-foreground px-4">
                        We've received your message and will get back to you shortly.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        <div>
                          <label htmlFor="name" className="block text-xs sm:text-sm font-semibold text-foreground mb-2">
                            Full Name *
                          </label>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="h-10 sm:h-12"
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-xs sm:text-sm font-semibold text-foreground mb-2"
                          >
                            Email Address *
                          </label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="h-10 sm:h-12"
                            placeholder="john@example.com"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-xs sm:text-sm font-semibold text-foreground mb-2">
                          Phone Number *
                        </label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="h-10 sm:h-12"
                          placeholder="(720) 555-0123"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="message"
                          className="block text-xs sm:text-sm font-semibold text-foreground mb-2"
                        >
                          Tell us about your project *
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          required
                          value={formData.message}
                          onChange={handleChange}
                          rows={5}
                          className="sm:rows-6"
                          placeholder="Please describe your landscaping needs, property size, and any specific requirements..."
                        />
                      </div>
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-heading font-semibold text-base sm:text-lg uppercase tracking-wide shadow-lg h-12 sm:h-14"
                      >
                        Send Message
                        <Send className="ml-2" size={18} className="sm:w-5 sm:h-5" />
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 sm:py-16 bg-accent">
        <div className="container mx-auto px-4">
          <Card className="border-none shadow-lg overflow-hidden">
            <CardContent className="p-0">
              <div className="aspect-[16/9] sm:aspect-[21/9] bg-muted flex items-center justify-center">
                <div className="text-center px-4">
                  <MapPin size={40} className="mx-auto mb-4 text-primary sm:w-12 sm:h-12" />
                  <p className="font-heading font-semibold text-base sm:text-lg text-foreground">
                    Serving Denver, CO and Surrounding Areas
                  </p>
                  <p className="text-sm sm:text-base text-muted-foreground mt-2">Map integration placeholder</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
