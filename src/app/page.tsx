"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="largeSizeMediumTitles"
        background="aurora"
        cardStyle="subtle-shadow"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "Reviews",
          id: "#reviews",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Royal Taste"
      button={{
        text: "Reserve a Table",
        href: "#contact",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "radial-gradient",
      }}
      title="Welcome To Royal Taste"
      description="Experience fresh, delicious food in an inviting ambiance, tailored for your best dining moments. We blend tradition with innovation."
      tag="Experience Fine Dining"
      buttons={[
        {
          text: "Explore Menu",
          href: "#menu",
        },
        {
          text: "Reserve Your Table",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/restaurant-hall-with-turquoise-chairs-white-walls-french-windows-curtains_140725-8450.jpg",
          imageAlt: "Luxurious restaurant interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-salmon-salad-with-avocado-wasabi-sauce-plate-plaid-fabric_141793-11665.jpg",
          imageAlt: "Gourmet dish being served",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hookah-bowl-with-fruit-slices_140725-4982.jpg",
          imageAlt: "Elegant restaurant decor",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/male-chef-kitchen-cooking_23-2148934674.jpg",
          imageAlt: "Chef preparing gourmet food",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/vintage-light-lamp_1203-3094.jpg",
          imageAlt: "Modern restaurant ambiance",
        },
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="Loved by Foodies & Critics Alike"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "About Royal Taste",
        },
      ]}
      buttons={[
        {
          text: "Learn More About Us",
          href: "#",
        },
      ]}
      description="At Royal Taste, we pride ourselves on delivering a premium dining experience. Our commitment to using the freshest ingredients, combined with exceptional service, ensures every visit is memorable. From authentic Indian recipes to innovative culinary creations, our goal is to provide an unforgettable gastronomic journey for all our guests."
      imageSrc="http://img.b2bpic.net/free-photo/view-chef-working-kitchen_23-2149728007.jpg"
      imageAlt="Chef preparing food in a clean kitchen"
    />
  </div>

  <div id="specialities" data-section="specialities">
      <FeatureCardNineteen
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          tag: "Classic Indian",
          title: "Paneer Butter Masala",
          subtitle: "Creamy & Rich",
          description: "A rich and creamy Indian curry made with soft paneer cubes cooked in a buttery tomato gravy.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-from-afar-stuffed-cabbage-stuffed-cabbage-bowls-herbs-white-yellow-sauces-black-pepper-spices-rice-sour-cream-multicolored-checkered-tablecloth-dark-surface_140725-118672.jpg",
          imageAlt: "Paneer Butter Masala",
        },
        {
          tag: "Signature Dish",
          title: "Hyderabadi Biryani",
          subtitle: "Authentic Aromatic",
          description: "Fragrant basmati rice cooked with tender meat or vegetables, infused with aromatic spices for a royal taste.",
          imageSrc: "http://img.b2bpic.net/free-photo/anise-board-near-rice-dish_23-2147894745.jpg",
          imageAlt: "Hyderabadi Biryani",
        },
        {
          tag: "Vegetarian Delight",
          title: "Royal Thali",
          subtitle: "A Grand Spread",
          description: "An exquisite platter featuring a variety of seasonal vegetables, dal, bread, rice, and dessert, offering a complete meal.",
          imageSrc: "http://img.b2bpic.net/free-photo/ramadan-celebration-with-delicious-food_23-2151404326.jpg",
          imageAlt: "Royal Thali",
        },
      ]}
      title="Our Specialities"
      description="Discover the dishes that make Royal Taste a culinary destination. Each dish is crafted with passion and expertise."
      tag="Featured Dishes"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Appetizer",
          name: "Paneer Tikka",
          price: "₹320",
          rating: 5,
          reviewCount: "120 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/chicken-barbecue-lavash-with-bbq-sauce-onion-salad_114579-3622.jpg",
          imageAlt: "Paneer Tikka",
        },
        {
          id: "p2",
          brand: "Main Course",
          name: "Chicken Tikka Masala",
          price: "₹450",
          rating: 5,
          reviewCount: "150 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/indian-butter-chicken-black-bowl-wooden-table_123827-20544.jpg",
          imageAlt: "Chicken Tikka Masala",
        },
        {
          id: "p3",
          brand: "Bread",
          name: "Garlic Naan",
          price: "₹80",
          rating: 5,
          reviewCount: "90 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-composition-nutritious-roti_23-2149034030.jpg",
          imageAlt: "Garlic Naan",
        },
        {
          id: "p4",
          brand: "Rice",
          name: "Vegetable Pulao",
          price: "₹250",
          rating: 4,
          reviewCount: "75 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-plain-boiled-rice-with-different-spices_140725-150755.jpg",
          imageAlt: "Vegetable Pulao",
        },
        {
          id: "p5",
          brand: "Dessert",
          name: "Gulab Jamun",
          price: "₹150",
          rating: 5,
          reviewCount: "110 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-sweet-tang-yuan-arrangement_23-2149149071.jpg",
          imageAlt: "Gulab Jamun",
        },
        {
          id: "p6",
          brand: "Beverage",
          name: "Mango Lassi",
          price: "₹180",
          rating: 5,
          reviewCount: "85 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-watermelon-jam-with-wooden-background_114579-8643.jpg",
          imageAlt: "Mango Lassi",
        },
      ]}
      title="Our Full Menu"
      description="Explore our diverse range of delectable dishes, from appetizers to desserts, crafted to perfection."
      tag="Culinary Delights"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "15+",
          description: "Years of Culinary Excellence",
        },
        {
          id: "m2",
          value: "5000+",
          description: "Happy Regular Customers",
        },
        {
          id: "m3",
          value: "100+",
          description: "Unique Dishes Served",
        },
      ]}
      title="Restaurant Highlights"
      description="A glance at what makes Royal Taste a cherished dining spot."
      tag="Our Achievements"
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Neha Sharma",
          role: "Food Critic",
          testimonial: "Royal Taste delivers an unparalleled dining experience. The Paneer Butter Masala is simply divine!",
          imageSrc: "http://img.b2bpic.net/free-photo/man-enjoying-some-takeaway-food-outdoors_23-2149050341.jpg",
          imageAlt: "Neha Sharma",
        },
        {
          id: "t2",
          name: "Rohan Patel",
          role: "Regular Customer",
          testimonial: "Always a pleasure to dine here. The Hyderabadi Biryani is consistently excellent, and the service is top-notch.",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-young-woman-hands-holds-two-burgers-blurred-background_169016-43765.jpg",
          imageAlt: "Rohan Patel",
        },
        {
          id: "t3",
          name: "Priya Singh",
          role: "Blogger",
          testimonial: "The ambiance is perfect for a special evening, and every dish on the menu is a masterpiece. Highly recommended!",
          imageSrc: "http://img.b2bpic.net/free-photo/girl-is-sitting-table-restaurant-drink-wine-enjoy-bouquet-red-roses-flower-waiting-date_496169-289.jpg",
          imageAlt: "Priya Singh",
        },
        {
          id: "t4",
          name: "Ananya Rao",
          role: "Local Guide",
          testimonial: "From the appetizers to the desserts, Royal Taste never disappoints. A true gem for authentic Indian cuisine.",
          imageSrc: "http://img.b2bpic.net/free-photo/personnel-serving-coffee-order_482257-75904.jpg",
          imageAlt: "Ananya Rao",
        },
        {
          id: "t5",
          name: "Vikram Malhotra",
          role: "Food Enthusiast",
          testimonial: "The Royal Thali is an absolute must-try! A perfect blend of flavors and textures, truly a royal feast.",
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-toasting-while-eating_23-2148451660.jpg",
          imageAlt: "Vikram Malhotra",
        },
      ]}
      title="What Our Guests Say"
      description="Hear from our happy customers about their Royal Taste experience."
      tag="Customer Reviews"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you offer vegetarian and vegan options?",
          content: "Yes, our menu includes a wide array of vegetarian dishes, and we can accommodate vegan requests. Please inform your server.",
        },
        {
          id: "f2",
          title: "Can I make a reservation online?",
          content: "Absolutely! You can make a reservation directly through our website via the 'Contact Us' section or by calling us.",
        },
        {
          id: "f3",
          title: "Do you host private events or parties?",
          content: "Yes, Royal Taste has private dining spaces perfect for events, corporate gatherings, and parties. Please contact us for details and customized menus.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/people-looking-day-menu_52683-113115.jpg"
      imageAlt="Restaurant staff assisting a customer"
      mediaAnimation="slide-up"
      mediaPosition="right"
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about Royal Taste and our services."
      tag="Got Questions?"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Contact Us"
      description="We would love to hear from you! Reach out for reservations, inquiries, or feedback."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Your Phone Number",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message or Reservation Details",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-couple-having-lunch-luxury-restaurant_23-2150598345.jpg"
      imageAlt="Elegant restaurant dining area"
      mediaPosition="left"
      buttonText="Send Message"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Menu",
              href: "#menu",
            },
            {
              label: "Customer Reviews",
              href: "#reviews",
            },
            {
              label: "FAQs",
              href: "#faq",
            },
          ],
        },
        {
          title: "Our Services",
          items: [
            {
              label: "Reservations",
              href: "#contact",
            },
            {
              label: "Private Events",
              href: "#contact",
            },
            {
              label: "Catering",
              href: "#contact",
            },
            {
              label: "Gift Cards",
              href: "#",
            },
          ],
        },
        {
          title: "Contact Us",
          items: [
            {
              label: "Email: info@royaltaste.com",
              href: "mailto:info@royaltaste.com",
            },
            {
              label: "Phone: +91 123 456 7890",
              href: "tel:+911234567890",
            },
            {
              label: "Address: 123 Royal Street, Culinary City",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Royal Taste. All rights reserved."
      bottomRightText="Crafted with passion by Royal Taste"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
