import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import { Clock, FileText, Shield } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function ApplicationPage() {
  return (
    <>
  <div id="application-form" data-section="application-form">
    <SectionErrorBoundary name="application-form">
          <AboutFeaturesSplit
      tag="Candidatura de Investidor"
      title="O primeiro passo."
      description="Preencha os seus dados para iniciarmos o diagnóstico de perfil de investidor. Garantimos confidencialidade total."
      items={[
        {
          icon: Shield,
          title: "Confidencialidade",
          description: "Os seus dados estão protegidos conforme as normas vigentes.",
        },
        {
          icon: Clock,
          title: "Resposta Rápida",
          description: "Entraremos em contacto em até 48 horas úteis.",
        },
        {
          icon: FileText,
          title: "Processo Estruturado",
          description: "Daremos início à análise do seu perfil de capital.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/real-estate-accommodation-property-investment-graphic-word_53876-121003.jpg"
    />
    </SectionErrorBoundary>
  </div>

  <div id="application-cta" data-section="application-cta">
    <SectionErrorBoundary name="application-cta">
          <ContactCta
      tag="Ação"
      text="Aguardamos o seu contacto para estruturar o seu próximo portfólio."
      primaryButton={{
        text: "Enviar Candidatura",
        href: "#",
      }}
      secondaryButton={{
        text: "Voltar ao Início",
        href: "/",
      }}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
