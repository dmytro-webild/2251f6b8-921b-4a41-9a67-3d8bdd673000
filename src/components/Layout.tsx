import FooterMinimal from '@/components/sections/footer/FooterMinimal';
import NavbarFloating from '@/components/ui/NavbarFloating';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "Sobre",
    "href": "/#about"
  },
  {
    "name": "Mercados",
    "href": "/#markets"
  },
  {
    "name": "Framework",
    "href": "/#framework"
  },
  {
    "name": "Pacotes",
    "href": "/#packages"
  },
  {
    "name": "Processo",
    "href": "/#process"
  },
  {
    "name": "Equipa",
    "href": "/#team"
  },
  {
    "name": "Historial",
    "href": "/#history"
  },
  {
    "name": "Porquê Nós",
    "href": "/#why-us"
  }
];

  return (
    <StyleProvider buttonVariant="elastic" siteBackground="floatingGradient" heroBackground="lightRaysCenter">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarFloating
      logo="CPS"
      ctaButton={{
        text: "Apply Now",
        href: "/application",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterMinimal
      brand="Cloud Properties Solutions Ltd"
      copyright="© 2026 Cloud Properties Solutions Ltd · United Kingdom. Todos os direitos reservados."
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
