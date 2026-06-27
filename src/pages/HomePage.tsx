import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import HeroBrand from '@/components/sections/hero/HeroBrand';
import TeamListCards from '@/components/sections/team/TeamListCards';
import { BarChart, Database, Globe } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBrand
      brand="Onde os dados encontram a estratégia e a execução."
      description="Estruturamos investimentos imobiliários com base em dados e inteligência, criando portfólios focados em crescimento real."
      primaryButton={{
        text: "Iniciar Candidatura",
        href: "/application",
      }}
      secondaryButton={{
        text: "Explorar Framework",
        href: "/#framework",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/modern-data-visualization-tech-office_23-2151964665.jpg?_wi=1"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutFeaturesSplit
      tag="Quem Somos"
      title="Especialistas em investimento estruturado."
      description="Uma consultora especializada em investimento orientado por dados, estruturação de capital e inteligência de mercado internacional."
      items={[
        {
          icon: Database,
          title: "Orientação por Dados",
          description: "Decisões baseadas em fundamentos reais, evitando especulação.",
        },
        {
          icon: Globe,
          title: "Alcance Internacional",
          description: "Presentes em 5 mercados globais para diversificação estratégica.",
        },
        {
          icon: BarChart,
          title: "Foco em Cash Flow",
          description: "Transformação de capital em ativos de longo prazo e crescimento.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/trading-manager-working-with-stock-market-diagrams-looking-real-time-stattistics-trend-with-forex-exchange-profit-rate-analyzing-hedge-fund-index-global-money-investment-laptop_482257-50292.jpg"
    />
    </SectionErrorBoundary>
  </div>

  <div id="markets" data-section="markets">
    <SectionErrorBoundary name="markets">
          <FeaturesImageBento
      tag="Mercados"
      title="Cinco mercados. Uma estratégia."
      description="Análise técnica detalhada aplicada aos mercados mais resilientes do mundo."
      items={[
        {
          title: "Reino Unido",
          description: "BTL, HMO, BRRR e ativos comerciais.",
          imageSrc: "http://img.b2bpic.net/free-photo/real-estate-housing-brokerage-concept_53876-120663.jpg",
        },
        {
          title: "Portugal",
          description: "Golden Visa, arrendamento curto, valorização costeira.",
          imageSrc: "http://img.b2bpic.net/free-photo/female-assistant-writing-data-documents-taking-notes-papers-create-annual-report-executive-employee-planning-investment-with-analytics-statistics-laptop-files_482257-67059.jpg",
        },
        {
          title: "Cabo Verde",
          description: "Rendimento emergente, turismo e acessibilidade.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-messy-creative-strategy-education-occupation-concept_53876-42755.jpg",
        },
        {
          title: "Dubai",
          description: "Imposto zero, off-plan e liquidez global.",
          imageSrc: "http://img.b2bpic.net/free-photo/three-office-men-estimating-mock-up-model-future-terraced-house-caucasian-engineer-glasses-holding-miniature-smiling-other-colleagues-suits-looking-tiny-house-with-interest_273609-5766.jpg",
        },
        {
          title: "África do Sul",
          description: "Yields premium residencial e turismo.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-modern-minimalist-desk_23-2148238604.jpg",
        },
        {
          title: "Análise CPS",
          description: "Metodologia de due diligence rigorosa.",
          imageSrc: "http://img.b2bpic.net/free-photo/male-hand-holding-project-plan-statistics-screen-close-up_1163-5283.jpg",
        },
        {
          title: "Conectividade",
          description: "Rede global de parceiros locais.",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-luxurious-corporate-high-end-office-designed-ceo-leader_482257-101437.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="team" data-section="team">
    <SectionErrorBoundary name="team">
          <TeamListCards
      tag="A Nossa Equipa"
      title="Experiência Institucional"
      groups={[
        {
          title: "Direcção Estratégica",
          members: [
            {
              name: "Ruben Von-Haffe",
              role: "Fundador & Consultor Estratégico",
              detail: "10+ anos em mercados financeiros. Especialista em engenharia financeira imobiliária.",
              imageSrc: "http://img.b2bpic.net/free-photo/confident-handsome-middle-aged-entrepreneur_1262-4871.jpg",
            },
            {
              name: "Equipa CPS",
              role: "Comunicação Institucional",
              detail: "Liderança de marca e relação com investidores.",
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-businessman-standing-airport-terminal_107420-85070.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/modern-data-visualization-tech-office_23-2151964665.jpg?_wi=2",
          imageAlt: "business executive portrait",
        },
      ]}
      description="Profissionais dedicados à excelência operacional e à criação de valor a longo prazo para investidores institucionais."
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact-cta" data-section="contact-cta">
    <SectionErrorBoundary name="contact-cta">
          <ContactCta
      tag="Candidatura"
      text="Pronto para estruturar o seu capital com precisão institucional?"
      primaryButton={{
        text: "Iniciar Candidatura",
        href: "/application",
      }}
      secondaryButton={{
        text: "WhatsApp",
        href: "https://wa.me/244942067597",
      }}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
