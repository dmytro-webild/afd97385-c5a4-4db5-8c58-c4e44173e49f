"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { Flame } from "lucide-react";

export default function MenuPage() {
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

      <div id="menu-full" data-section="menu-full">
        <ProductCardThree
          title="Our Complete Menu"
          description="Explore our full selection of authentic grilled chicken, traditional Arabic dishes, and delicious sides. Each item is prepared fresh daily using premium ingredients."
          tag="Full Selection"
          tagIcon={Flame}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Reserve Now",
              href: "/contact",
            },
          ]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          products={[
            {
              id: "grilled-chicken-half",
              name: "Half Grilled Chicken",
              price: "AED 25",
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-festive-christmas-meal-assortment_23-2148746116.jpg?_wi=2",
              imageAlt: "Succulent grilled chicken with herbs and spices",
            },
            {
              id: "grilled-chicken-full",
              name: "Full Grilled Chicken",
              price: "AED 45",
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-festive-christmas-meal-assortment_23-2148746116.jpg?_wi=3",
              imageAlt: "Whole grilled chicken perfectly seasoned",
            },
            {
              id: "chicken-shawarma",
              name: "Chicken Shawarma",
              price: "AED 20",
              imageSrc: "http://img.b2bpic.net/free-photo/shawarma-wraps-served-with-sauce-french-fries_141793-369.jpg?_wi=2",
              imageAlt: "Tender shawarma meat in fresh pita bread",
            },
            {
              id: "beef-shawarma",
              name: "Beef Shawarma",
              price: "AED 25",
              imageSrc: "http://img.b2bpic.net/free-photo/shawarma-wraps-served-with-sauce-french-fries_141793-369.jpg?_wi=3",
              imageAlt: "Premium beef shawarma wrap",
            },
            {
              id: "mixed-grill-xl",
              name: "Mixed Grill XL",
              price: "AED 85",
              imageSrc: "http://img.b2bpic.net/free-photo/lule-chicken-kebab-with-vegetables-table_140725-6705.jpg?_wi=2",
              imageAlt: "Premium mixed grill with variety of meats",
            },
            {
              id: "kebab-mix",
              name: "Kebab Mix Special",
              price: "AED 55",
              imageSrc: "http://img.b2bpic.net/free-photo/lule-chicken-kebab-with-vegetables-table_140725-6705.jpg?_wi=3",
              imageAlt: "Grilled kebab skewers variety",
            },
            {
              id: "arabic-mezze-deluxe",
              name: "Arabic Mezze Deluxe",
              price: "AED 60",
              imageSrc: "http://img.b2bpic.net/free-photo/people-table-enjoying-feast-first-day-passover-seder_23-2150247761.jpg?_wi=2",
              imageAlt: "Premium Arabic appetizers collection",
            },
            {
              id: "grilled-veggies",
              name: "Grilled Vegetables Platter",
              price: "AED 18",
              imageSrc: "http://img.b2bpic.net/free-photo/lule-chicken-kebab-with-vegetables-table_140725-6705.jpg?_wi=4",
              imageAlt: "Fresh grilled vegetables",
            },
          ]}
          gridVariant="bento-grid"
          animationType="slide-up"
          ariaLabel="Complete menu showcase"
        />
      </div>

      <div id="order-now" data-section="order-now">
        <ContactSplitForm
          title="Order Your Favorite Dishes"
          description="Choose your preferred service – dine-in, drive-through, or delivery. Place your order now and enjoy Chickana's authentic flavors."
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
              name: "service",
              type: "text",
              placeholder: "Dine-in / Drive-through / Delivery",
            },
          ]}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/top-view-dining-tables-without-food_23-2150157785.jpg?_wi=2"
          imageAlt="restaurant table setup elegant place settings"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Place Order"
          ariaLabel="Order form for menu items"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/travelling-iran_8327-274.jpg?_wi=2"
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