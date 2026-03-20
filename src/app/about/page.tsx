"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import SplitAbout from "@/components/sections/about/SplitAbout";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { Heart, Leaf, ChefHat, Users } from "lucide-react";

export default function AboutPage() {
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
        { label: "Menu", href: "/menu" },
        { label: "About Us", href: "/about" },
        { label: "Contact", href: "/contact" },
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
        { label: "Dine-In", href: "/contact" },
        { label: "Drive-Through", href: "/contact" },
        { label: "Delivery", href: "/contact" },
        { label: "Catering", href: "/contact" },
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
          navItems={navItems}
          brandName="Chickana"
          bottomLeftText="Al Zahiyah, Abu Dhabi"
          bottomRightText="055 808 0936"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="About Chickana Restaurant"
          description="Chickana Restaurant is a beloved destination for authentic grilled chicken and traditional Arabic cuisine. Established with a passion for quality and hospitality, we've built our reputation on fresh ingredients, expert preparation, and genuine care for our guests."
          tag="Our Story"
          tagIcon={Heart}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Book a Table",
              href: "/contact",
            },
          ]}
          buttonAnimation="slide-up"
          bulletPoints={[
            {
              title: "Premium Quality",
              description: "Every dish is crafted with the finest ingredients and time-honored techniques.",
              icon: ChefHat,
            },
            {
              title: "Local Excellence",
              description: "Supporting local suppliers while delivering world-class dining experiences.",
              icon: Leaf,
            },
            {
              title: "Family Values",
              description: "We treat every guest like family, ensuring memorable meals and service.",
              icon: Users,
            },
            {
              title: "Authentic Flavors",
              description: "Traditional recipes passed down through generations, perfected by our chefs.",
              icon: Heart,
            },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/arab-restaurant_23-2147794221.jpg?_wi=2"
          imageAlt="Chickana Restaurant interior and team"
          mediaAnimation="slide-up"
          imagePosition="left"
          textboxLayout="default"
          useInvertedBackground={false}
          ariaLabel="About Chickana Restaurant section"
        />
      </div>

      <div id="why-choose-us" data-section="why-choose-us">
        <SplitAbout
          title="Why Choose Chickana?"
          description="From the moment you step into Chickana, you'll experience the difference that quality, passion, and hospitality make. Our commitment to excellence extends to every aspect of your visit."
          tag="Excellence"
          tagIcon={Heart}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "View Our Menu",
              href: "/menu",
            },
          ]}
          buttonAnimation="slide-up"
          bulletPoints={[
            {
              title: "Fresh Daily",
              description: "All ingredients sourced fresh daily, prepared to order for maximum quality.",
              icon: Leaf,
            },
            {
              title: "Expert Team",
              description: "Our skilled chefs bring years of culinary expertise and passion to every plate.",
              icon: ChefHat,
            },
            {
              title: "Customer First",
              description: "Your satisfaction is our priority. Flexible service options to fit your lifestyle.",
              icon: Users,
            },
            {
              title: "Community Hub",
              description: "More than a restaurant – a gathering place where memories are made.",
              icon: Heart,
            },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/top-view-dining-tables-without-food_23-2150157785.jpg?_wi=3"
          imageAlt="restaurant table setup elegant place settings"
          mediaAnimation="slide-up"
          imagePosition="right"
          textboxLayout="default"
          useInvertedBackground={false}
          ariaLabel="Why choose Chickana section"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="My family has been coming to Chickana for over a year now. It's not just the delicious food, it's the welcoming atmosphere and genuine care from the team. This is our favorite restaurant in Abu Dhabi!"
          rating={5}
          author="Fatima Hassan"
          avatars={[
            {
              src: "http://img.b2bpic.net/free-photo/close-up-portrait-young-woman-home-cute-modern-girl-sitting-kitchen-floor-smiling_1258-200101.jpg",
              alt: "Fatima Hassan",
            },
            {
              src: "http://img.b2bpic.net/free-photo/front-view-smiley-man-meditating-outdoors-yoga-mat_23-2148988368.jpg",
              alt: "Ahmed Al-Mazrouei",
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

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/travelling-iran_8327-274.jpg?_wi=3"
          imageAlt="Middle Eastern restaurant exterior entrance facade"
          columns={footerColumns}
          logoText="Chickana"
          copyrightText="© 2025 Chickana Restaurant. All rights reserved."
          ariaLabel="Site footer"
        />
      </div>
    </ThemeProvider>
  );
}