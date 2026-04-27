"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextAbout from '@/components/sections/about/TextAbout';
import { Building } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSizeMediumTitles"
        background="grid"
        cardStyle="glass-depth"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Anasayfa",
          id: "hero",
        },
        {
          name: "Hakkımızda",
          id: "about",
        },
        {
          name: "Ekipmanlar",
          id: "products",
        },
        {
          name: "İletişim",
          id: "contact",
        },
      ]}
      brandName="Mepa Temizlik"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Mepa Temizlik"
      description="Profesyonel temizlik çözümleri, TASKİ makineleri ve NITEX kalitesiyle işletmeniz için mükemmel hijyen."
      buttons={[
        {
          text: "Ürünleri İncele",
          href: "#products",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cleaning-products-grey-background_23-2147860280.jpg",
          imageAlt: "Endüstriyel temizlik",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/retro-vacuum-cleaner_23-2150711806.jpg",
          imageAlt: "TASKİ temizlik",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-white-medical-suit-blue-gloves-blue-protective-mask-with-stethoscope-pink_140725-14829.jpg",
          imageAlt: "NITEX eldiven",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/professional-cleaning-service-people-working-together-office_23-2150520599.jpg",
          imageAlt: "Profesyonel hizmet",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/container-with-alcohol-gel-gloves-surgical-mask_58702-821.jpg",
          imageAlt: "Hijyenik çözümler",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/pink-smoke-background-with-young-adult_23-2149681378.jpg",
          imageAlt: "Kaliteli temizlik",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="Temizlikte Profesyonel Partneriniz"
      tag="Vizyonumuz"
      tagIcon={Building}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Neden Bizi Seçmelisiniz?"
      description="Mepa Temizlik, yüksek kalite standartları ve dünya markalarıyla sektörde lider."
      accordionItems={[
        {
          id: "1",
          title: "TASKİ Kalitesi",
          content: "Dünya devi TASKİ temizlik makineleri ile üstün performans.",
        },
        {
          id: "2",
          title: "NITEX Eldivenleri",
          content: "Kendi markamız olan NITEX ile yüksek koruma ve konfor.",
        },
        {
          id: "3",
          title: "Sektörel Uzmanlık",
          content: "Yılların verdiği tecrübe ile işletmenize özel çözümler.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-white-shirt-works-with-cement_1157-37362.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "TASKİ Ergodisc",
          price: "İncele",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-barista-work-cafe_176532-11596.jpg",
        },
        {
          id: "p2",
          name: "TASKİ Swingo",
          price: "İncele",
          imageSrc: "http://img.b2bpic.net/free-photo/kitchen-sponge-wooden-table_58702-1853.jpg",
        },
        {
          id: "p3",
          name: "NITEX Nitril Eldiven",
          price: "İncele",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-man-showing-his-hands-with-blue-gloves-blue-space_140725-11186.jpg",
        },
        {
          id: "p4",
          name: "NITEX Pudrasız Eldiven",
          price: "İncele",
          imageSrc: "http://img.b2bpic.net/free-photo/young-doctor-wearing-surgical-gloves_23-2148847157.jpg",
        },
        {
          id: "p5",
          name: "TASKİ Aero Plus",
          price: "İncele",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-doing-house-work-with-rechargeable-vacuum-cleaner_1303-30065.jpg",
        },
        {
          id: "p6",
          name: "NITEX Muayene Eldiveni",
          price: "İncele",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-doctor-putting-glove_23-2149551131.jpg",
        },
      ]}
      title="Ekipmanlarımız"
      description="Profesyonel TASKİ makineleri ve NITEX eldiven çeşitlerimiz."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Başarılarımız"
      tag="Verilerle Mepa"
      metrics={[
        {
          id: "m1",
          value: "1000+",
          description: "Mutlu Müşteri",
        },
        {
          id: "m2",
          value: "15+",
          description: "Yıllık Tecrübe",
        },
        {
          id: "m3",
          value: "500+",
          description: "Ürün Çeşidi",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Ali Yılmaz",
          role: "İşletme Sahibi",
          company: "TemizAŞ",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-black-suit_23-2148401442.jpg",
        },
        {
          id: "2",
          name: "Ayşe Demir",
          role: "Satın Alma",
          company: "Otel Zinciri",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-glasses-portrait_1262-1461.jpg",
        },
        {
          id: "3",
          name: "Mehmet Can",
          role: "Müdür",
          company: "Fabrika A",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-businessman-standing-airport_107420-85035.jpg",
        },
        {
          id: "4",
          name: "Zeynep Koç",
          role: "İdari İşler",
          company: "Hastane",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-business-woman-smiling_23-2148352574.jpg",
        },
        {
          id: "5",
          name: "Canan Taş",
          role: "Operasyon",
          company: "Okul",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-successful-woman-with-blue-shirt_1098-3627.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "5/5",
          label: "Memnuniyet",
        },
        {
          value: "Hızlı",
          label: "Teslimat",
        },
        {
          value: "Kalite",
          label: "Standart",
        },
      ]}
      title="Müşteri Görüşleri"
      description="Mepa Temizlik hakkında neler söylediler?"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Ürünleriniz garantili mi?",
          content: "Evet, tüm cihazlar orijinal garantilidir.",
        },
        {
          id: "f2",
          title: "NITEX eldivenleri toptan satıyor musunuz?",
          content: "Evet, kurumsal toptan satışlarımız mevcuttur.",
        },
        {
          id: "f3",
          title: "TASKİ servis hizmeti var mı?",
          content: "Yetkili servis ağı ile destek sağlamaktayız.",
        },
      ]}
      title="Sıkça Sorulanlar"
      faqsAnimation="slide-up"
      description="Temizlik ekipmanları hakkında merak edilenler."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "gradient-bars",
      }}
      tag="İletişim"
      title="Bize Ulaşın"
      description="Temizlik ihtiyaçlarınız için profesyonel çözümlerimizden yararlanın."
      imageSrc="http://img.b2bpic.net/free-photo/smiling-customer-service-agent_23-2151933135.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Mepa Temizlik"
      columns={[
        {
          title: "Kurumsal",
          items: [
            {
              label: "Hakkımızda",
              href: "#about",
            },
          ],
        },
        {
          title: "Hizmetler",
          items: [
            {
              label: "Ürünler",
              href: "#products",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
