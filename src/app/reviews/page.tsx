"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import Link from "next/link";

export default function ReviewsPage() {
  const navItems = [
    { name: "Home", id: "home" },
    { name: "Menu", id: "menu" },
    { name: "About", id: "about" },
    { name: "Reviews", id: "reviews" },
    { name: "Contact", id: "contact" },
  ];

  const footerColumns = [
    {
      title: "Quick Links",
      items: [
        { label: "Home", href: "/" },
        { label: "Menu", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "Contact", href: "/" },
      ],
    },
    {
      title: "Contact Info",
      items: [
        { label: "Phone: 055 808 0936", href: "tel:+971558080936" },
        { label: "Al Zahiyah, Abu Dhabi", href: "#" },
        { label: "Open Daily 11 AM - 11 PM", href: "#" },
        { label: "Email: info@chickana.ae", href: "mailto:info@chickana.ae" },
      ],
    },
    {
      title: "Services",
      items: [
        { label: "Dine-In", href: "/" },
        { label: "Drive-Through", href: "/" },
        { label: "Delivery", href: "/" },
        { label: "Catering", href: "/" },
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Refund Policy", href: "#" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="small"
      sizing="mediumLarge"
      background="circleGradient"
      cardStyle="inset"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="Chickana"
          navItems={navItems}
          bottomLeftText="Al Zahiyah, Abu Dhabi"
          bottomRightText="055 808 0936"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="The best grilled chicken in Abu Dhabi! Fresh, flavorful, and the service is always welcoming. Every time we visit, we're reminded why Chickana is our favorite restaurant. The team goes above and beyond to make sure we have an amazing experience."
          rating={5}
          author="Ahmed Al-Mazrouei"
          avatars={[
            {
              src: "http://img.b2bpic.net/free-photo/front-view-smiley-man-meditating-outdoors-yoga-mat_23-2148988368.jpg",
              alt: "Ahmed Al-Mazrouei",
            },
            {
              src: "http://img.b2bpic.net/free-photo/close-up-portrait-young-woman-home-cute-modern-girl-sitting-kitchen-floor-smiling_1258-200101.jpg",
              alt: "Fatima Hassan",
            },
            {
              src: "http://img.b2bpic.net/free-photo/man-enjoying-summer-wearing-summer-clothes_58466-10958.jpg",
              alt: "Omar Al-Neyadi",
            },
            {
              src: "http://img.b2bpic.net/free-photo/stylish-woman-enjoying-outdoors_1153-476.jpg",
              alt: "Leila Mohamed",
            },
          ]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
          useInvertedBackground={false}
          ariaLabel="Customer testimonial showcase"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Share Your Experience"
          description="Have you dined with us at Chickana? We'd love to hear about your experience! Share your feedback or contact us with any questions about your visit."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email", required: true },
            { name: "phone", type: "tel", placeholder: "Your Phone Number" },
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your experience at Chickana...",
            rows: 5,
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/top-view-dining-tables-without-food_23-2150157785.jpg?_wi=4"
          imageAlt="Chickana Restaurant dining experience"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Submit Review"
          ariaLabel="Customer review and feedback form"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/travelling-iran_8327-274.jpg?_wi=4"
          imageAlt="Chickana Restaurant ambiance"
          logoText="Chickana"
          copyrightText="© 2025 Chickana Restaurant. All rights reserved."
          columns={footerColumns}
          ariaLabel="Site footer"
        />
      </div>
    </ThemeProvider>
  );
}