"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import HeroBillboard from "@/components/sections/hero/HeroBillboard";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import SplitAbout from "@/components/sections/about/SplitAbout";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { Clock, Flame, Heart, Leaf, ChefHat, Users, Truck } from "lucide-react";

export default function HomePage() {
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

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Welcome to Chickana Restaurant"
          description="Authentic grilled chicken and Arabic cuisine in the heart of Al Zahiyah. Fresh ingredients, bold flavors, and unforgettable dining experiences."
          background="radial-gradient"
          tag="Open Now"
          tagIcon={Clock}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Call Now: 055 808 0936",
              href: "tel:+971558080936",
            },
            {
              text: "Book a Table",
              href: "/contact",
            },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/cafe-with-burning-candles-tables_140725-7784.jpg"
          imageAlt="Chickana Restaurant signature grilled chicken"
          mediaAnimation="slide-up"
          ariaLabel="Hero section showcasing Chickana Restaurant"
        />
      </div>

      <div id="menu-highlights" data-section="menu-highlights">
        <ProductCardThree
          title="Our Signature Dishes"
          description="Discover our most popular menu items, handpicked to showcase the best of our culinary expertise."
          tag="Featured Items"
          tagIcon={Flame}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "View Full Menu",
              href: "/menu",
            },
          ]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          products={[
            {
              id: "grilled-chicken",
              name: "Grilled Chicken Special",
              price: "AED 35",
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-festive-christmas-meal-assortment_23-2148746116.jpg?_wi=1",
              imageAlt: "Succulent grilled chicken with herbs and spices",
            },
            {
              id: "mixed-grill",
              name: "Mixed Grill Platter",
              price: "AED 65",
              imageSrc: "http://img.b2bpic.net/free-photo/lule-chicken-kebab-with-vegetables-table_140725-6705.jpg?_wi=1",
              imageAlt: "Assorted grilled meats and vegetables",
            },
            {
              id: "arabic-mezze",
              name: "Arabic Mezze Combo",
              price: "AED 45",
              imageSrc: "http://img.b2bpic.net/free-photo/people-table-enjoying-feast-first-day-passover-seder_23-2150247761.jpg?_wi=1",
              imageAlt: "Traditional Arabic appetizers and dips",
            },
            {
              id: "shawarma-wrap",
              name: "Premium Shawarma Wrap",
              price: "AED 28",
              imageSrc: "http://img.b2bpic.net/free-photo/shawarma-wraps-served-with-sauce-french-fries_141793-369.jpg?_wi=1",
              imageAlt: "Tender shawarma meat in fresh pita bread",
            },
          ]}
          gridVariant="bento-grid"
          animationType="slide-up"
          ariaLabel="Signature menu items showcase"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="The Chickana Story"
          description="Since opening our doors, Chickana Restaurant has been dedicated to serving the finest grilled chicken and authentic Arabic cuisine to the Al Zahiyah community and visitors alike."
          tag="Our Heritage"
          tagIcon={Heart}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Learn More",
              href: "/about",
            },
          ]}
          buttonAnimation="slide-up"
          bulletPoints={[
            {
              title: "Fresh Ingredients",
              description: "We source only the freshest local and premium ingredients daily.",
              icon: Leaf,
            },
            {
              title: "Expert Preparation",
              description: "Our skilled chefs combine traditional recipes with modern techniques.",
              icon: ChefHat,
            },
            {
              title: "Community Focused",
              description: "Serving Al Zahiyah with pride and genuine hospitality.",
              icon: Users,
            },
            {
              title: "Multiple Services",
              description: "Dine-in, drive-through, and no-contact delivery options available.",
              icon: Truck,
            },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/arab-restaurant_23-2147794221.jpg?_wi=1"
          imageAlt="Chickana Restaurant interior and team"
          mediaAnimation="slide-up"
          imagePosition="right"
          textboxLayout="default"
          useInvertedBackground={false}
          ariaLabel="About Chickana Restaurant section"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="The best grilled chicken in Abu Dhabi! Fresh, flavorful, and the service is always welcoming. We visit at least twice a week."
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

      <div id="cta-section" data-section="cta-section">
        <ContactSplitForm
          title="Ready to Experience Chickana?"
          description="Join us for an unforgettable dining experience. Reserve your table today or place an order for delivery."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Your Phone Number",
            },
          ]}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/top-view-dining-tables-without-food_23-2150157785.jpg?_wi=1"
          imageAlt="restaurant table setup elegant place settings"
          mediaAnimation="slide-up"
          mediaPosition="left"
          buttonText="Get in Touch"
          ariaLabel="Quick contact and reservation CTA"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/travelling-iran_8327-274.jpg?_wi=1"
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