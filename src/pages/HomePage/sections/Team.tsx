// Created by add_section_from_catalog (TeamGlassCards).

import React from 'react';
import TeamGlassCards from '@/components/sections/team/TeamGlassCards';

export default function TeamSection(): React.JSX.Element {
  return (
    <div data-webild-section="team" id="team">
      <TeamGlassCards
        description="Profissionais dedicados à excelência operacional e à criação de valor a longo prazo para investidores institucionais."
        members={[{"imageSrc":"https://storage.googleapis.com/webild/users/user_3FgizJPnF6WQDxjt1WXtWpNAETJ/uploaded-1782580962362-bo7siijh.png","role":"Fundador & Consultor Estratégico de Investimento. 10+ anos em mercados financeiros (banca, análise, risco, estruturação de capital).","name":"Ruben Von-Haffe"},{"name":"Co-fundador (CPS)","imageSrc":"https://storage.googleapis.com/webild/users/user_3FgizJPnF6WQDxjt1WXtWpNAETJ/uploaded-1782581794956-dvat0pst.png","role":"Especialista em Comunicação Institucional e Marketing. Lidera marca e comunicação."}]}
        title="Experiência Institucional"
        tag="A Nossa Equipa"
      />
    </div>
  );
}
