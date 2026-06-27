import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import HeroBrand from '@/components/sections/hero/HeroBrand';
import TeamListCards from '@/components/sections/team/TeamListCards';
import FooterMinimal from '@/components/sections/footer/FooterMinimal';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-section="hero">
        <SectionErrorBoundary name="hero">
          <HeroBrand
            brand="Onde os dados encontram a estratégia e a execução."
            description="Estruturamos investimentos imobiliários com base em dados e inteligência, criando portfólios focados em crescimento real."
            primaryButton={{ text: "Iniciar Candidatura", href: "/application" }}
            secondaryButton={{ text: "Explorar Framework", href: "/#framework" }}
            imageSrc="https://images.pexels.com/photos/17144737/pexels-photo-17144737.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=17144737"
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
              { icon: "Database", title: "Orientação por Dados", description: "Decisões baseadas em fundamentos reais, evitando especulação." },
              { icon: "Globe", title: "Alcance Internacional", description: "Presentes em 5 mercados globais para diversificação estratégica." },
              { icon: "BarChart", title: "Foco em Cash Flow", description: "Transformação de capital em ativos de longo prazo e crescimento." },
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
              { title: "Reino Unido", description: "BTL, HMO, BRRR e ativos comerciais.", imageSrc: "https://images.pexels.com/photos/34493328/pexels-photo-34493328.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=34493328" },
              { title: "Portugal", description: "Golden Visa, arrendamento curto, valorização costeira.", imageSrc: "https://images.pexels.com/photos/16061716/pexels-photo-16061716.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=16061716" },
              { title: "Cabo Verde", description: "Rendimento emergente, turismo e acessibilidade.", imageSrc: "https://images.pexels.com/photos/13201411/pexels-photo-13201411.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=13201411" },
              { title: "Dubai", description: "Imposto zero, off-plan e liquidez global.", imageSrc: "https://images.pexels.com/photos/36260020/pexels-photo-36260020.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=36260020" },
              { title: "África do Sul", description: "Yields premium residencial e turismo.", imageSrc: "https://images.pexels.com/photos/32349462/pexels-photo-32349462.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=32349462" },
              { title: "Análise CPS", description: "Metodologia de due diligence rigorosa.", imageSrc: "http://img.b2bpic.net/free-photo/male-hand-holding-project-plan-statistics-screen-close-up_1163-5283.jpg" },
              { title: "Conectividade", description: "Rede global de parceiros locais.", imageSrc: "http://img.b2bpic.net/free-photo/empty-luxurious-corporate-high-end-office-designed-ceo-leader_482257-101437.jpg" },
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
                title: "Direcção Estratégica",                members: [
                  { name: "Ruben Von-Haffe", role: "Fundador & Consultor Estratégico", detail: "10+ anos em mercados financeiros. Especialista em engenharia financeira imobiliária.", imageSrc: "https://storage.googleapis.com/webild/users/user_3FgizJPnF6WQDxjt1WXtWpNAETJ/uploaded-1782580962362-bo7siijh.png" },
                  { name: "Equipa CPS", role: "Comunicação Institucional", detail: "Liderança de marca e relação com investidores.", imageSrc: "http://img.b2bpic.net/free-photo/smiling-businessman-standing-airport-terminal_107420-85070.jpg" },
                ]
              }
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
            primaryButton={{ text: "Iniciar Candidatura", href: "/application" }}
            secondaryButton={{ text: "WhatsApp", href: "https://wa.me/244942067597" }}
          />
        </SectionErrorBoundary>
      </div>

      <div id="footer" data-section="footer">
        <SectionErrorBoundary name="footer">
          <FooterMinimal
            brand="Cloud Properties Solutions Ltd"
            copyright="© 2026 Cloud Properties Solutions Ltd · United Kingdom. Todos os direitos reservados."
          />
        </SectionErrorBoundary>
      </div>
    </>
  );
}