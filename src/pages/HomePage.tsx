import HeroWordmarkProduct from "@/components/sections/hero/HeroWordmarkProduct";
import ProductCompareTable from "@/components/sections/product/ProductCompareTable";
import PricingRingCards from "@/components/sections/pricing/PricingRingCards";
import TeamTiltedPortraits from "@/components/sections/team/TeamTiltedPortraits";
import FeaturesRibbonCards from "@/components/sections/features/FeaturesRibbonCards";
import TestimonialPhotoRail from "@/components/sections/testimonial/TestimonialPhotoRail";
import FaqCircleRows from "@/components/sections/faq/FaqCircleRows";
import ContactPanelForm from "@/components/sections/contact/ContactPanelForm";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkRise from "@/components/loaders/LoaderWordmarkRise";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <ModelStage
        src="https://storage.googleapis.com/webild/default/models/matcha-latte-cup/model.d41d0070a5a9.glb"
        node="Soda can (Short)"
        finishes={{
          "Can metal material": {
            color: "#5b7049",
            metalness: 0.8,
            roughness: 0.3
          }
        }}
        hide={[]}
        scale={1.26}
      />

      <LoaderWordmarkRise
        brand="Luna's Matcha"
        introDelay={1.6}
      />

      <div id="hero" data-webild-section="HeroWordmarkProduct" data-webild-section-id="HeroWordmarkProduct-1" data-section="hero">
        <HeroWordmarkProduct
          media="model"
          brand="LUNA"
          title="MATCHA SLOW ALOHA"
          description="Small-batch matcha and hojicha lattes whisked to order at Da Tambayan Corner in Kahului. Pick your milk and sweetener."
          primaryButton={{
            text: "Order Ahead",
            href: "#contact"
          }}
          items={[
            {
              value: "100",
              unit: "%",
              title: "fresh made"
            },
            {
              value: "7",
              unit: "day",
              title: "open weekly"
            },
            {
              value: "4",
              unit: "opt",
              title: "milk choices"
            }
          ]}
          introDelay={1.6}
          marquee="WHISKED WITH ALOHA"
          model={[
            {
              at: 0,
              rz: -18,
              ry: -30,
              rx: 8,
              scale: 1,
              sm: {
                scale: 0.85
              }
            },
            {
              at: 0.6,
              free: 1,
              rz: -6,
              ry: 60,
              rx: 4,
              scale: 0.75,
              sm: {
                free: 0,
                scale: 0.85
              }
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="ProductCompareTable" data-webild-section-id="ProductCompareTable-1" data-section="product">
        <ProductCompareTable
          media="model"
          productImageSrc="https://img.b2bpic.net/free-photo/green-milky-cocktail-with-icecream-ball-terrace_114579-3678.jpg"
          productImageAlt="Green milky cocktail with icecream ball in the terrace."
          title="Better than coffee."
          accent="Feel the energy."
          benefitsLabel="Matcha Perks"
          name="Luna's"
          otherLabel="Basic Coffee"
          items={[
            {
              title: "Whisked to order fresh",
              ours: true,
              other: false
            },
            {
              title: "Ceremonial grade tea",
              ours: true,
              other: false
            },
            {
              title: "Four plant milk options",
              ours: true,
              other: false
            },
            {
              title: "Real fruit and honey",
              ours: true,
              other: false
            },
            {
              title: "Zero artificial syrups",
              ours: true,
              other: false
            },
            {
              title: "Made with local aloha",
              ours: true,
              other: false
            }
          ]}
          model={{
            ry: 20,
            rz: 0,
            scale: 0.5,
            sm: {
              scale: 0.78
            }
          }}
        />
      </div>

      <div id="pricing" data-webild-section="PricingRingCards" data-webild-section-id="PricingRingCards-1" data-section="pricing">
        <PricingRingCards
          media="model"
          title="Here while they last"
          accent="Limited specials"
          description="Two new seasonal lattes whisked fresh in Kahului."
          items={[
            {
              title: "Banana Pudding",
              price: "$10",
              period: "16 oz",
              features: [
                "House seasonal recipe",
                "Whisked to order",
                "Pick milk & sweetener"
              ],
              button: {
                text: "Order ahead",
                href: "#contact"
              }
            },
            {
              title: "Ube Matcha",
              price: "$10",
              period: "16 oz",
              features: [
                "House seasonal recipe",
                "Whisked to order",
                "Pick milk & sweetener"
              ],
              button: {
                text: "Order ahead",
                href: "#contact"
              }
            }
          ]}
          model={{
            rz: -14,
            ry: 600,
            scale: 0.6,
            y: -0.5,
            sm: {
              y: 0,
              scale: 0.85
            }
          }}
        />
      </div>

      <div id="team" data-webild-section="TeamTiltedPortraits" data-webild-section-id="TeamTiltedPortraits-1" data-section="team">
        <TeamTiltedPortraits
          media="image"
          title="The family"
          accent="behind every cup."
          items={[
            {
              title: "Jessica Sullivan",
              description: "Co-Founder & Whisk Master",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-model-man-shirt-drinking-coffee_1303-10686.jpg",
              imageAlt: "Woman model in man shirt drinking coffee"
            },
            {
              title: "Jordan Morales",
              description: "Co-Founder & Truck Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/baker-man-taking-photo-mobile-phone-t-shirt_176474-23504.jpg",
              imageAlt: "Baker man taking photo on mobile phone in t-shirt"
            },
            {
              title: "Lauren Patel",
              description: "Flavor & Recipe Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/young-smiling-blonde-russian-girl-holds-coffee-cup-isolated-orange-space-with-copy-space_141793-60030.jpg",
              imageAlt: "Young smiling blonde russian girl holds coffee cup isolated on orange space with copy space"
            },
            {
              title: "Luke Ramirez",
              description: "Operations Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-friends-with-delicious-drinks_23-2149910970.jpg",
              imageAlt: "Side view friends with delicious drinks"
            },
            {
              title: "Chloe Murphy",
              description: "Customer Experience Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/low-angle-beautiful-woman-with-coffee-cup_23-2149708101.jpg",
              imageAlt: "Low angle beautiful woman with coffee cup"
            },
            {
              title: "Daniel Webb",
              description: "Barista & Shift Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-male-courier-green-uniform-cape-holding-delivery-coffee-cup-with-notepad-pen-pink-desk-uniform-delivery-service-company-job_140725-39243.jpg",
              imageAlt: "Front view male courier in green uniform and cape holding delivery coffee cup with notepad and pen on the pink desk uniform delivery service company job"
            }
          ]}
          model={{
            rz: 8,
            ry: 480,
            scale: 0.68,
            sm: {
              scale: 0.85
            }
          }}
        />
      </div>

      <div id="services" data-webild-section="FeaturesRibbonCards" data-webild-section-id="FeaturesRibbonCards-1" data-section="services">
        <FeaturesRibbonCards
          media="image"
          items={[
            {
              title: "Made Fresh",
              description: "Whisked to order every time. Never pre-batched, so every single cup is rich and fresh.",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-glass-matcha-tea-chopping-board_23-2148378852.jpg",
              imageAlt: "High angle of glass of matcha tea on chopping board"
            },
            {
              title: "Plant Based",
              description: "Choose oat, almond, soy, or coconut milk with any drink on our menu.",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-open-glass-bottle-cup-filled-with-milk-spoon-walnut-oats-brown-pot-ice-wall_140725-142662.jpg",
              imageAlt: "Side view of open glass bottle cup filled with milk spoon and walnut oats in brown pot on ice wall"
            },
            {
              title: "Real Ingredients",
              description: "Sweetened with organic raw honey, real fruit purees, maple syrup, or agave.",
              imageSrc: "https://img.b2bpic.net/free-photo/green-tea-iced-tall-glass-with-cream-topped-with-iced-green-tea-decorated-with-green-tea-powder_1150-22924.jpg",
              imageAlt: "Green tea iced in a tall glass with cream topped with iced green tea. Decorated with green tea powder."
            },
            {
              title: "Maui Owned",
              description: "100% family-owned food truck parked at Da Tambayan Corner in Kahului.",
              imageSrc: "https://img.b2bpic.net/free-photo/lavender-matcha-milkshakes_23-2151961961.jpg",
              imageAlt: "two lattes with lavender sprigs"
            }
          ]}
          title="Crafted with care,"
          accent="whisked with aloha."
          model={[
            {
              rz: -16,
              ry: 150,
              rx: 8,
              scale: 0.85
            },
            {
              rz: 14,
              ry: 230,
              rx: -10,
              scale: 0.85
            },
            {
              rz: -8,
              ry: 300,
              rx: 12,
              scale: 0.8
            },
            {
              rz: 18,
              ry: 380,
              rx: -4,
              scale: 0.9
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoRail" data-webild-section-id="TestimonialPhotoRail-1" data-section="testimonial">
        <TestimonialPhotoRail
          media="image"
          title="Local Matcha Love"
          label="What Kahului is saying"
          imageSrc="https://img.b2bpic.net/free-photo/hot-green-tea-glass-with-cream-topped-with-green-tea-decorated-with-green-tea-powder_1150-23336.jpg?_wi=1"
          items={[
            {
              title: "Best Strawberry Matcha",
              quote: "The strawberry matcha with oat milk is so smooth. Hands down my favorite morning stop in Kahului!",
              name: "Daniel Webb",
              badge: "Local"
            },
            {
              title: "Always Whisked Fresh",
              quote: "You can taste the quality in every cup. Never bitter, perfectly whisked to order every single time.",
              name: "Chloe Murphy",
              badge: "Verified"
            },
            {
              title: "Love the Hojicha",
              quote: "The hojicha latte with honey and almond milk is incredible. So comforting and rich!",
              name: "Luke Ramirez",
              badge: "Regular"
            },
            {
              title: "Honey Lavender Magic",
              quote: "The honey lavender blend is out of this world. Ordering online saves so much time during morning rush.",
              name: "Lauren Patel",
              badge: "Verified"
            },
            {
              title: "Maui Must Visit",
              quote: "Friendly staff at Da Tambayan Corner! I grab a 24 oz iced classic matcha every weekend.",
              name: "Jessica Sullivan",
              badge: "Local"
            }
          ]}
          model={{
            rx: 25,
            ry: 520,
            rz: 0,
            scale: 0.75,
            sm: {
              scale: 0.85
            }
          }}
        />
      </div>

      <div id="faq" data-webild-section="FaqCircleRows" data-webild-section-id="FaqCircleRows-1" data-section="faq">
        <FaqCircleRows
          media="image"
          title="Before you swing by"
          accent="Visit us"
          items={[
            {
              title: "Where is the truck located?",
              description: "We are parked at Da Tambayan Corner, 70 Lono Ave in Kahului."
            },
            {
              title: "What are your hours?",
              description: "We are open Monday through Friday from 8 AM to 7 PM, and Saturday through Sunday from 9 AM to 6 PM."
            },
            {
              title: "Do you offer plant-based milk?",
              description: "Yes, we offer oat, almond, soy, and coconut milk choices for your lattes."
            },
            {
              title: "How do I beat the morning rush?",
              description: "We strongly recommend ordering online for pickup between 8 and 10 AM so your drink is ready when you arrive."
            },
            {
              title: "What sweeteners do you offer?",
              description: "We offer organic raw honey, real fruit puree, maple syrup, and agave syrup."
            }
          ]}
          model={{
            rz: 10,
            ry: 700,
            rx: -6,
            scale: 0.56,
            sm: {
              scale: 0.62
            }
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactPanelForm" data-webild-section-id="ContactPanelForm-1" data-section="contact">
        <ContactPanelForm
          media="image"
          title="Order ahead."
          accent="Skip the morning rush."
          fields={[
            {
              name: "name",
              label: "Name",
              type: "text",
              placeholder: "Your full name"
            },
            {
              name: "phone",
              label: "Phone",
              type: "tel",
              placeholder: "For pickup SMS notification"
            },
            {
              name: "pickup_time",
              label: "Pickup time",
              type: "text",
              placeholder: "Estimated arrival time in Kahului"
            },
            {
              name: "order_details",
              label: "Order details",
              type: "textarea",
              placeholder: "Specify drinks, milk, and sweetener choices"
            }
          ]}
          button={{
            text: "Submit order",
            href: "#product"
          }}
          model={{
            rz: -6,
            ry: 760,
            scale: 0.9,
            sm: {
              scale: 0.85
            }
          }}
          successText="Order received, mahalo!"
          sendingText="Sending order..."
          errorText="Failed to send, try again"
        />
      </div>
    </>
  );
}
