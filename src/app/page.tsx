"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroSplitTestimonial from "@/components/sections/hero/HeroSplitTestimonial";
import TestimonialAboutCard from "@/components/sections/about/TestimonialAboutCard";
import FeatureCardEight from "@/components/sections/feature/FeatureCardEight";
import TestimonialCardTwo from "@/components/sections/testimonial/TestimonialCardTwo";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import FaqDouble from "@/components/sections/faq/FaqDouble";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { Zap, CheckCircle, Target, Lightbulb, Star, Handshake, Quote, HelpCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="small"
      sizing="mediumLargeSizeLargeTitles"
      background="aurora"
      cardStyle="gradient-bordered"
      primaryButtonStyle="flat"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Deulkar Digital"
          navItems={[
            { name: "How It Works", id: "features" },
            { name: "Why Us", id: "about" },
            { name: "Testimonials", id: "testimonial" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" },
          ]}
          button={{ text: "Get Started", href: "contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitTestimonial
          title="Drive Local Business Growth with Digital Excellence"
          description="We create high-converting websites and digital strategies that turn local businesses into industry leaders. Get more qualified leads, increase revenue, and establish your online dominance."
          tag="Lead Generation Agency"
          tagIcon={Zap}
          tagAnimation="slide-up"
          imagePosition="right"
          imageSrc="http://img.b2bpic.net/free-photo/tablet-shows-analytics-data-meeting_482257-120318.jpg?_wi=1"
          imageAlt="Digital marketing dashboard"
          mediaAnimation="blur-reveal"
          buttons={[
            { text: "Get Your Free Strategy Call", href: "contact" },
            { text: "See Our Work", href: "testimonial" },
          ]}
          buttonAnimation="slide-up"
          testimonials={[
            {
              name: "Michael Torres",              handle: "Owner, Torres Construction",              testimonial: "Within 3 months, we went from zero online presence to landing 5+ qualified leads per week. Game-changing results.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/confident-indian-business-man-sitting-armchair_1262-3183.jpg?_wi=1"},
            {
              name: "Sarah Chen",              handle: "CEO, Chen's Salon & Spa",              testimonial: "Their team understood our local market perfectly. Bookings increased by 200% in the first quarter. Absolutely brilliant.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/male-executive-with-glasses_1098-760.jpg?_wi=1"},
          ]}
          testimonialRotationInterval={5000}
          background={{ variant: "glowing-orb" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <TestimonialAboutCard
          tag="Why Choose Us"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          title="We Don't Just Build Websites – We Build Revenue Engines"
          description="Results-Driven Strategy"
          subdescription="Every project is backed by data, market research, and proven conversion tactics tailored to your local market."
          icon={Target}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af2oRbvjosISftuIWUHCKV1Y1F/uploaded-1772970679186-y1q5qk4q.png"
          imageAlt="Deulkar Digital team collaboration"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardEight
          title="Our Proven Process"
          description="From discovery to launch and beyond, we follow a structured methodology that delivers consistent results."
          tag="How It Works"
          tagIcon={Lightbulb}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              title: "Discovery & Strategy",              description: "We analyze your business, competitors, and local market to create a targeted digital strategy that generates qualified leads.",              imageSrc: "http://img.b2bpic.net/free-photo/tablet-shows-analytics-data-meeting_482257-120318.jpg?_wi=2"},
            {
              id: 2,
              title: "Design & Development",              description: "Our team builds a high-converting website optimized for your target audience with seamless user experience and fast load times.",              imageSrc: "http://img.b2bpic.net/free-photo/tablet-shows-analytics-data-meeting_482257-120318.jpg?_wi=3"},
            {
              id: 3,
              title: "Launch & Optimization",              description: "We deploy your website, set up analytics, and continuously optimize based on real user data to maximize conversions.",              imageSrc: "http://img.b2bpic.net/free-photo/tablet-shows-analytics-data-meeting_482257-120318.jpg?_wi=4"},
            {
              id: 4,
              title: "Growth & Scaling",              description: "We implement ongoing marketing strategies to drive consistent traffic, leads, and revenue growth month after month.",              imageSrc: "http://img.b2bpic.net/free-photo/tablet-shows-analytics-data-meeting_482257-120318.jpg?_wi=5"},
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardTwo
          title="Join Our Success Stories"
          description="Hear directly from local business owners who transformed their growth with Deulkar Digital."
          tag="Client Testimonials"
          tagIcon={Star}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          testimonials={[
            {
              id: "1",              name: "James Rodriguez",              role: "Owner, Rodriguez Plumbing Services",              testimonial: "Deulkar Digital transformed how we reach customers. We went from struggling to get leads to having a waiting list. Their expertise in local SEO is unmatched.",              imageSrc: "http://img.b2bpic.net/free-photo/confident-indian-business-man-sitting-armchair_1262-3183.jpg?_wi=2",              icon: Quote,
            },
            {
              id: "2",              name: "Emily Watson",              role: "Manager, Watson's Digital Marketing",              testimonial: "The team's strategic approach and attention to detail delivered results beyond our expectations. Our conversion rate tripled within 6 months.",              imageSrc: "http://img.b2bpic.net/free-photo/male-executive-with-glasses_1098-760.jpg?_wi=2",              icon: Quote,
            },
            {
              id: "3",              name: "David Kim",              role: "Founder, Kim's Home Services",              testimonial: "Professional, responsive, and results-oriented. Deulkar Digital isn't just an agency – they're true business partners invested in our success.",              imageSrc: "http://img.b2bpic.net/free-photo/confident-businessman-with-colleagues_107420-74320.jpg",              icon: Quote,
            },
            {
              id: "4",              name: "Lisa Anderson",              role: "CEO, Anderson Construction Group",              testimonial: "We tried other agencies before Deulkar Digital. The difference in strategy, execution, and ROI is night and day. Highly recommended.",              imageSrc: "http://img.b2bpic.net/free-photo/positive-middle-aged-business-leader-window_1262-5388.jpg",              icon: Quote,
            },
            {
              id: "5",              name: "Marcus Thompson",              role: "Owner, Thompson's Auto Repair",              testimonial: "From website design to lead generation, Deulkar Digital handled everything seamlessly. Our business has grown more in the last year than the previous three combined.",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-business-woman-portrait_23-2149280717.jpg",              icon: Quote,
            },
            {
              id: "6",              name: "Sophie Laurent",              role: "Director, Laurent's Event Planning",              testimonial: "Exceptional service and outstanding results. The team understood our brand and created a digital presence that truly represents who we are and attracts our ideal clients.",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-woman-office-suit-sitting-outdoors-looking-confident_1258-123395.jpg",              icon: Quote,
            },
          ]}
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofOne
          title="Trusted by Industry Leaders"
          description="We've partnered with some of the world's most innovative companies to deliver exceptional digital solutions."
          tag="Our Partners"
          tagIcon={Handshake}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "Google Partners",            "Shopify Plus",            "HubSpot",            "Stripe Certified",            "Amazon Web Services",            "Microsoft Azure",            "Slack Works",            "FastAPI"]}
          logos={[
            "http://img.b2bpic.net/free-vector/gradient-colored-go-logo-template_23-2148978956.jpg",            "http://img.b2bpic.net/free-vector/coloured-infinite-symbols-collection_1025-925.jpg",            "http://img.b2bpic.net/free-vector/set-flat-design-e-commerce-logos_23-2148943572.jpg",            "http://img.b2bpic.net/free-photo/design-space-computer-laptop-screen_53876-14487.jpg",            "http://img.b2bpic.net/free-photo/woman-holding-bra_23-2147688440.jpg",            "http://img.b2bpic.net/free-vector/purchase-online-onboarding-app_23-2148408408.jpg",            "http://img.b2bpic.net/free-vector/colored-star-logotype_1025-566.jpg",            "http://img.b2bpic.net/free-vector/flat-design-advertising-agency-logo_23-2149995562.jpg"]}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Get answers to common questions about our services, process, and how we help local businesses grow."
          tag="Support"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          faqs={[
            {
              id: "1",              title: "How long does it take to see results?",              content: "Most of our clients see meaningful results within 4-8 weeks. Website traffic typically increases within the first month, while lead generation and conversions improve steadily as we optimize based on data. Some clients report qualified leads within 2-3 weeks of launch."},
            {
              id: "2",              title: "What's included in your web design service?",              content: "Our web design service includes strategy consultation, responsive design, development, SEO optimization, conversion optimization, analytics setup, and ongoing support. We handle everything from domain setup to SSL certificates and monthly performance monitoring."},
            {
              id: "3",              title: "Do you offer ongoing support and maintenance?",              content: "Yes, absolutely. We provide ongoing support packages that include website maintenance, updates, security monitoring, performance optimization, and regular strategy reviews. Our team is always available to help you adapt to market changes."},
            {
              id: "4",              title: "How much does a website cost?",              content: "Website costs vary based on complexity, features, and your specific business needs. We offer flexible pricing ranging from starter packages for small businesses to enterprise solutions for larger organizations. We always provide transparent quotes with no hidden fees."},
            {
              id: "5",              title: "What if I'm not happy with the results?",              content: "Your satisfaction is our priority. We offer a satisfaction guarantee on all projects. If you're not happy with our work within 30 days of launch, we'll make adjustments at no additional cost. We're committed to your success."},
            {
              id: "6",              title: "Can you help with lead generation specifically?",              content: "Yes, lead generation is our specialty. We combine technical SEO, content strategy, paid advertising, and conversion optimization to ensure your website consistently generates qualified leads from your target audience in your local market."}
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to transform your digital presence and dominate your local market? Let's discuss how Deulkar Digital can drive real business growth for you."
          animationType="entrance-slide"
          buttons={[
            { text: "Schedule Your Free Strategy Call", href: "#" },
            { text: "Call Us Now: 1-800-DEULKAR", href: "#" },
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Deulkar Digital"
          columns={[
            {
              items: [
                { label: "How It Works", href: "#features" },
                { label: "Why Us", href: "#about" },
                { label: "Our Process", href: "#features" },
                { label: "Testimonials", href: "#testimonial" },
              ],
            },
            {
              items: [
                { label: "Contact Us", href: "#contact" },
                { label: "Email: hello@deulkar.com", href: "mailto:hello@deulkar.com" },
                { label: "Phone: 1-800-DEULKAR", href: "tel:1-800-335-5527" },
                { label: "Get Support", href: "#" },
              ],
            },
            {
              items: [
                { label: "Services", href: "#" },
                { label: "Web Design", href: "#" },
                { label: "Lead Generation", href: "#" },
                { label: "Digital Strategy", href: "#" },
              ],
            },
            {
              items: [
                { label: "Company", href: "#" },
                { label: "About Deulkar", href: "#about" },
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
              ],
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
