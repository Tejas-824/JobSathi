import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import HeroSection from "@/components/hero";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Image from "next/image";
import { features } from "@/data/features";
import { testimonial } from "@/data/testimonial";
import { faqs } from "@/data/faqs";
import { howItWorks } from "@/data/howItWorks";

export default function LandingPage() {
  return (
    <>
      <div className="grid-background"></div>

      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
         <h2 className="text-4xl font-extrabold tracking-tight text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
            Boost Your Career with Smart Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border-2 border-gray-200 hover:border-indigo-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 bg-white/80 backdrop-blur-sm"
              >
               <CardContent className="pt-6 text-center flex flex-col items-center">
                  <div className="flex flex-col items-center justify-center space-y-4">
                    <div className="text-indigo-600 transform scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
     <section className="w-full py-16 md:py-24 bg-white">
  <div className="container mx-auto px-4 md:px-8">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-5xl mx-auto text-center">
      {[
        { value: "50+", label: "Industries Covered" },
        { value: "1000+", label: "Real Interview Questions" },
        { value: "95%", label: "Success Rate" },
        { value: "24/7", label: "AI-Powered Support" },
      ].map((item, index) => (
        <div
          key={index}
          className="group flex flex-col items-center justify-center space-y-3 p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md bg-white transition-all duration-300 hover:-translate-y-1"
        >
          <h3 className="text-4xl font-extrabold text-gray-900 transition-transform duration-300 group-hover:scale-110">
            {item.value}
          </h3>
          <p className="text-gray-500 text-sm sm:text-base">
            {item.label}
          </p>
          <div className="h-1 w-12 bg-blue-500/50 rounded-full group-hover:w-16 transition-all duration-300"></div>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* How It Works Section */}
      <section className="w-full py-16 md:py-24 bg-background">
  <div className="container mx-auto px-4 md:px-8">
    <div className="text-center max-w-3xl mx-auto mb-14">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
        How It Works
      </h2>
      <p className="text-muted-foreground text-base md:text-lg">
        Follow four easy steps to fast-track your career growth
      </p>
      <div className="mt-4 w-16 h-1 mx-auto bg-primary/70 rounded-full"></div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto">
      {howItWorks.map((item, index) => (
        <div
          key={index}
          className="group flex flex-col items-center text-center space-y-4 p-6 rounded-2xl border border-gray-200 shadow-sm bg-white hover:shadow-md hover:-translate-y-1 transition-all duration-300"
        >
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl group-hover:bg-primary/20 transition-all duration-300">
            {item.icon}
          </div>

          <h3 className="font-semibold text-lg md:text-xl text-gray-900 group-hover:text-primary transition-colors duration-300">
            {item.title}
          </h3>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>


     {/* Hear From Our Users */}
      <section className="w-full py-16 md:py-24 bg-gradient-to-b from-white via-gray-50 to-white">
  <div className="container mx-auto px-4 md:px-8">
    {/* Title */}
    <div className="text-center mb-14">
      <h2 className="text-3xl md:text-4xl font-bold mb-3 text-gray-900">
        Hear From Our Users
      </h2>
      <p className="text-muted-foreground text-base md:text-lg">
        Real experiences from people who fast-tracked their careers with us
      </p>
      <div className="mt-4 w-16 h-1 mx-auto bg-primary/70 rounded-full"></div>
    </div>

    {/* Testimonials Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
      {testimonial.map((testimonial, index) => (
        <div
          key={index}
          className="group relative bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
        >
          {/* Accent gradient glow */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          {/* Content */}
          <div className="relative flex flex-col space-y-4">
            <div className="flex items-center space-x-4 mb-2">
              <div className="relative h-12 w-12 flex-shrink-0">
                <Image
                  width={48}
                  height={48}
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="rounded-full object-cover border-2 border-primary/40"
                />
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  {testimonial.author}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role}
                </p>
                <p className="text-sm text-primary">{testimonial.company}</p>
              </div>
            </div>

            <blockquote className="relative text-gray-600 italic leading-relaxed">
              <span className="absolute -top-3 -left-1 text-4xl text-primary opacity-50">
                &ldquo;
              </span>
              {testimonial.quote}
              <span className="absolute -bottom-3 right-1 text-4xl text-primary opacity-50">
                &rdquo;
              </span>
            </blockquote>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* FAQ Section */}
      <section className="w-full py-16 md:py-24 bg-gradient-to-b from-white via-gray-50 to-white">
  <div className="container mx-auto px-4 md:px-8">
    {/* Section Header */}
    <div className="text-center max-w-3xl mx-auto mb-14">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
        Frequently Asked Questions
      </h2>
      <p className="text-muted-foreground text-base md:text-lg">
        Get clear answers to common questions about our platform
      </p>
      <div className="mt-4 w-16 h-1 mx-auto bg-primary/70 rounded-full"></div>
    </div>

    {/* Accordion Section */}
    <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-sm p-6 md:p-8">
      <Accordion type="single" collapsible className="w-full divide-y divide-gray-200">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-left py-4 text-gray-900 font-medium hover:text-primary transition-colors duration-200">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="pb-4 text-muted-foreground text-sm md:text-base leading-relaxed">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </div>
</section>

      {/* CTA Section */}
     <section className="w-full">
  <div className="mx-auto py-24 bg-gradient-to-r from-blue-50 via-white to-blue-50 rounded-lg shadow-md">
    <div className="flex flex-col items-center justify-center space-y-6 text-center max-w-3xl mx-auto px-4">
      
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
        Ready to Take the Next Step?
      </h2>
      
      {/* Description */}
      <p className="mx-auto max-w-[600px] text-gray-700 md:text-xl">
        Join thousands of professionals who are accelerating their careers with AI-driven guidance.
      </p>

      {/* Button */}
      <Link href="/dashboard" passHref>
        <Button
          size="lg"
          variant="secondary"
          className="h-11 mt-5 bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-300"
        >
          Start Your Journey Today <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </Link>

    </div>
  </div>
</section>
    </>
  );
}