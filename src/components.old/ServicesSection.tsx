import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CTASection } from "./CTASection";
import { Instagram, Video, Target, Users, Calendar, BarChart } from "lucide-react";
import videoImage from "@/assets/video-production.jpg";
import analyticsImage from "@/assets/analytics-dashboard.jpg";

export const ServicesSection = () => {
  const services = [
    {
      id: "gestao",
      title: "Gestão de Redes Sociais",
      description: "Perfil planejado e impactante que gera autoridade",
      icon: <Instagram className="w-8 h-8" />,
      features: [
        "Perfil planejado e impactante",
        "Postagens mensais (Reels, carrosséis, cards, fotos profissionais)",
        "Encontros mensais para visualizar resultados e estratégias"
      ],
      image: null,
      ctaMessage: "Olá! Tenho interesse na Gestão de Redes Sociais. Gostaria de saber mais sobre como vocês podem me ajudar!"
    },
    {
      id: "audiovisual",
      title: "Audiovisual Criativo",
      description: "Conteúdos que comunicam e convertem",
      icon: <Video className="w-8 h-8" />,
      features: [
        "Roteiros exclusivos sob medida",
        "Produção de vídeos institucionais, Reels criativos e fotos profissionais",
        "Contratação pontual ou pacotes mensais"
      ],
      image: videoImage,
      ctaMessage: "Olá! Quero produzir conteúdos audiovisuais incríveis! Podem me ajudar com vídeos e fotos profissionais?"
    },
    {
      id: "trafego",
      title: "Tráfego Pago – O Acelerador de Crescimento",
      description: "Campanhas inteligentes que trazem clientes qualificados",
      icon: <Target className="w-8 h-8" />,
      features: [
        "Criação e gestão de campanhas no Meta Ads",
        "Estratégias personalizadas para atrair clientes qualificados",
        "Análise prévia do negócio para garantir retorno real"
      ],
      image: analyticsImage,
      ctaMessage: "Olá! Quero acelerar meu crescimento com tráfego pago! Vocês fazem análise prévia para garantir retorno?",
      note: "Antes de iniciar, fazemos uma análise rápida do seu negócio para garantir que a estratégia traga o retorno que você espera."
    }
  ];

  return (
    <section className="py-12 lg:py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-primary mb-4">
            E é assim que vamos fazer{" "}
            <span className="text-accent">o negócio funcionar</span>
          </h2>
          <p className="text-lg lg:text-xl text-foreground max-w-3xl mx-auto">
            Soluções completas e personalizadas para cada necessidade do seu negócio digital.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {services.map((service) => (
            <Card key={service.id} className="border-border shadow-elegant hover:shadow-xl transition-all group">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-accent group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <CardTitle className="text-xl font-bold text-primary">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {service.image && (
                  <div className="rounded-lg overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                )}

                <ul className="space-y-3">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {service.note && (
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                    <p className="text-sm text-accent font-medium">{service.note}</p>
                  </div>
                )}

                <CTASection
                  title={`Quero ${service.title.split(' –')[0]}`}
                  showEmailOption={false}
                  message={service.ctaMessage}
                />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Individual Section */}
        <div className="bg-gradient-section rounded-3xl p-12 text-center">
          <h3 className="text-2xl lg:text-4xl font-bold text-primary mb-4">
            Escolha o caminho certo para sua{" "}
            <span className="text-accent">presença digital</span>
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
            Você pode contratar nossos serviços individualmente ou combinar soluções para resultados ainda mais expressivos.
          </p>
          
          <div className="max-w-md mx-auto">
            <CTASection
              title="Quero uma consultoria personalizada"
              showEmailOption={true}
              message="Olá! Gostaria de uma consultoria para entender qual serviço é o melhor para meu negócio. Podem me ajudar?"
            />
          </div>
        </div>
      </div>
    </section>
  );
};