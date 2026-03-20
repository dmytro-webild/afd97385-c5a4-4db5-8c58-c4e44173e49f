"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { Clock } from "lucide-react";

export default function ContactPage() {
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

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Book Your Table or Get in Touch"
          description="Reserve your table, ask questions, or place an order. We're here to make your dining experience memorable."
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
            {
              name: "email",
              type: "email",
              placeholder: "Your Email (optional)",
            },
            {
              name: "date",
              type: "date",
              placeholder: "Preferred Date",
            },
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your reservation or inquiry...",
            rows: 5,
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/top-view-dining-tables-without-food_23-2150157785.jpg?_wi=5"
          imageAlt="restaurant table setup elegant place settings"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Reserve Now"
          ariaLabel="Contact and reservation form"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/travelling-iran_8327-274.jpg?_wi=5"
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