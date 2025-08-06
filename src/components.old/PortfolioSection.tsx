import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, Calendar, Eye } from "lucide-react";

export const PortfolioSection = () => {
  const portfolioItems = [
    {
      id: 1,
      type: "Gestão de Redes",
      client: "Clínica Estética Bella",
      before: "1.2k seguidores",
      after: "8.5k seguidores",
      metric: "+600% crescimento",
      period: "6 meses",
      description: "Estratégia focada em procedimentos estéticos e cuidados com a pele"
    },
    {
      id: 2,
      type: "Tráfego Pago",
      client: "Dr. João Cardiologista",
      before: "5 consultas/mês",
      after: "35 consultas/mês",
      metric: "+600% consultas",
      period: "3 meses",
      description: "Campanhas direcionadas para pacientes com problemas cardíacos"
    },
    {
      id: 3,
      type: "Audiovisual",
      client: "Nutricionista Marina",
      before: "2% engajamento",
      after: "15% engajamento",
      metric: "+750% engajamento",
      period: "4 meses",
      description: "Vídeos educativos sobre alimentação saudável e receitas"
    }
  ];

  const reelsShowcase = [
    { title: "Procedimento de Harmonização", views: "25.4k", engagement: "12%" },
    { title: "Dicas de Alimentação Saudável", views: "18.7k", engagement: "15%" },
    { title: "Cuidados Pós-Cirúrgicos", views: "31.2k", engagement: "18%" },
    { title: "Exercícios para o Coração", views: "22.1k", engagement: "14%" }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">
            Resultados que você pode{" "}
            <span className="text-accent">ver e sentir</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Números reais de clientes reais. Veja como transformamos presença digital em resultados concretos.
          </p>
        </div>

        {/* Cases de Sucesso */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {portfolioItems.map((item) => (
            <Card key={item.id} className="border-border shadow-elegant hover:shadow-xl transition-all group">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="bg-accent/10 text-accent">
                      {item.type}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{item.period}</span>
                  </div>

                  <div>
                    <h3 className="font-bold text-xl text-primary mb-2">{item.client}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-destructive/5 rounded-lg border border-destructive/20">
                      <span className="text-sm font-medium">Antes:</span>
                      <span className="text-destructive font-bold">{item.before}</span>
                    </div>

                    <div className="flex justify-center">
                      <TrendingUp className="text-accent" size={24} />
                    </div>

                    <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg border border-green-200">
                      <span className="text-sm font-medium">Depois:</span>
                      <span className="text-green-600 font-bold">{item.after}</span>
                    </div>
                  </div>

                  <div className="text-center p-4 bg-accent/10 rounded-lg">
                    <div className="text-2xl font-bold text-accent">{item.metric}</div>
                    <p className="text-sm text-muted-foreground">de crescimento</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Showcase de Reels */}
        <div className="bg-gradient-section rounded-3xl p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-4xl font-bold text-primary mb-4">
              Nossos <span className="text-accent">Reels em Destaque</span>
            </h3>
            <p className="text-lg text-muted-foreground">
              Conteúdos que engajam, educam e convertem
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {reelsShowcase.map((reel, index) => (
              <Card key={index} className="border-border bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all group cursor-pointer">
                <CardContent className="p-6">
                  <div className="aspect-[9/16] bg-gradient-hero rounded-lg mb-4 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2 text-white text-sm">
                        <Eye size={16} />
                        <span>{reel.views}</span>
                      </div>
                    </div>
                  </div>
                  
                  <h4 className="font-semibold text-sm text-primary mb-2 line-clamp-2">
                    {reel.title}
                  </h4>
                  
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {reel.engagement} engajamento
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Mini Case de Sucesso */}
          <div className="bg-accent/5 border border-accent/20 rounded-2xl p-8 text-center">
            <div className="max-w-4xl mx-auto">
              <h4 className="text-xl lg:text-3xl font-bold text-primary mb-4">
                Case de Sucesso: Clínica Odontológica Sorria+
              </h4>
              <p className="text-lg text-muted-foreground mb-6">
                Em apenas <strong className="text-accent">3 meses</strong>, a Clínica Sorria+ aumentou em{" "}
                <strong className="text-accent">60% o número de agendamentos</strong> com nossa estratégia completa 
                de gestão de redes sociais e tráfego pago.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">60%</div>
                  <p className="text-sm text-muted-foreground">+ Agendamentos</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">150%</div>
                  <p className="text-sm text-muted-foreground">+ Seguidores</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">R$ 45k</div>
                  <p className="text-sm text-muted-foreground">Faturamento adicional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};