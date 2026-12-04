import { Outlet } from "react-router-dom";
import NavbarPillLinks from "@/components/navbars/NavbarPillLinks";
import FooterPanelWordmark from "@/components/sections/footer/FooterPanelWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grain">
      <header data-webild-section="Header">
        <NavbarPillLinks
          brand="Luna's Matcha"
          navItems={[
            {
              name: "Menu",
              href: "#product"
            },
            {
              name: "Specials",
              href: "#pricing"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "Find Us",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Order Ahead",
            href: "#product"
          }}
          socials={[
            {
              platform: "instagram",
              href: "#"
            },
            {
              platform: "facebook",
              href: "#"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="grain">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterPanelWordmark
          title="Beat the morning rush with quick online pickup"
          button={{
            text: "Order ahead",
            href: "#contact"
          }}
          brand="Luna's Matcha"
          brandAccent="Kahului, Maui"
          wordmark="Luna's"
          links={[
            {
              text: "Drink Menu",
              href: "#product"
            },
            {
              text: "Seasonal Specials",
              href: "#pricing"
            },
            {
              text: "Visit FAQ",
              href: "#faq"
            },
            {
              text: "Hours & Map",
              href: "#contact"
            }
          ]}
          socials={[
            {
              label: "Instagram",
              href: "#",
              icon: "instagram"
            },
            {
              label: "TikTok",
              href: "#",
              icon: "tiktok"
            },
            {
              label: "Facebook",
              href: "#",
              icon: "facebook"
            }
          ]}
          copyright="© 2026 Luna's Matcha. All rights reserved."
          credit={{
            text: "Da Tambayan Corner · 70 Lono Ave",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/hot-green-tea-glass-with-cream-topped-with-green-tea-decorated-with-green-tea-powder_1150-23336.jpg?_wi=2"
          imageAlt="Iced matcha latte in glass at Luna's Matcha truck"
          model={{
            at: 0,
            rz: 0,
            ry: 1080,
            rx: 6,
            scale: 0.66,
            y: 6,
            sm: {
              opacity: 0
            }
          }}
        />
      </footer>
    </div>
  );
}
