import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, Target, Clock, TrendingDown } from "lucide-react";

const problems = [
  {
    icon: AlertTriangle,
    problem: "Sente que seu Instagram não transmite autoridade?",
    solution: "Ajustamos seu perfil e criamos conteúdos que passam confiança e profissionalismo.",
    color: "text-red-500"
  },
  {
    icon: TrendingDown,
    problem: "Já tentou anúncios e não teve retorno?",
    solution: "Montamos campanhas inteligentes que atraem pessoas realmente interessadas.",
    color: "text-orange-500"
  },
  {
    icon: Clock,
    problem: "Não tem tempo ou equipe para produzir bons conteúdos?",
    solution: "Nossa equipe cuida de tudo: do roteiro ao vídeo final.",
    color: "text-blue-500"
  },
  {
    icon: Target,
    problem: "Vê concorrentes crescendo enquanto você patina?",
    solution: "Nós posicionamos sua marca para que você seja lembrado e escolhido.",
    color: "text-green-500"
  }
];

export const ProblemsSection = () => {
  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16 animate-fade-in px-2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6 leading-tight">
            Se você passa por isso,{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              a solução está aqui
            </span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Identificamos os problemas mais comuns e criamos soluções personalizadas 
            para cada desafio do seu negócio.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {problems.map((item, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-elegant transition-all duration-500 hover:scale-105 animate-slide-up border-0 shadow-md"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-4 md:p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="p-2 md:p-3 bg-background rounded-full shadow-md group-hover:shadow-glow transition-shadow">
                    <item.icon className={`w-6 h-6 md:w-8 md:h-8 ${item.color}`} />
                  </div>
                </div>
                
                <h3 className="font-semibold text-foreground mb-3 text-sm md:text-base leading-tight">
                  {item.problem}
                </h3>
                
                <div className="h-px bg-gradient-primary mb-3 opacity-30"></div>
                
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  {item.solution}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};