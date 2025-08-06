import { CheckCircle, XCircle, ArrowRight } from "lucide-react";

export const PainSolutionSection = () => {
  const painSolutions = [
    {
      pain: "Sente que seu Instagram não transmite autoridade?",
      solution: "Ajustamos seu perfil e criamos conteúdos que passam confiança e profissionalismo.",
      icon: "📱"
    },
    {
      pain: "Já tentou anúncios e não teve retorno?",
      solution: "Montamos campanhas inteligentes que atraem pessoas realmente interessadas.",
      icon: "📊"
    },
    {
      pain: "Não tem tempo ou equipe para produzir bons conteúdos?",
      solution: "Nossa equipe cuida de tudo: do roteiro ao vídeo final.",
      icon: "🎬"
    },
    {
      pain: "Vê concorrentes crescendo enquanto você patina?",
      solution: "Nós posicionamos sua marca para que você seja lembrado e escolhido.",
      icon: "🚀"
    }
  ];

  return (
    <section className="py-12 lg:py-20 bg-gradient-section">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-primary mb-4">
            Se você passa por isso,{" "}
            <span className="text-accent">a solução está aqui</span>
          </h2>
          <p className="text-lg lg:text-xl text-foreground max-w-3xl mx-auto">
            Identificamos os principais desafios dos profissionais e criamos soluções personalizadas para cada um.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {painSolutions.map((item, index) => (
            <div key={index} className="bg-card rounded-2xl p-6 lg:p-8 shadow-elegant border border-border">
              <div className="flex items-start gap-4 lg:gap-6">
                {/* Icon */}
                <div className="text-3xl lg:text-4xl">{item.icon}</div>
                
                <div className="flex-1 space-y-3 lg:space-y-4">
                  {/* Pain */}
                  <div className="flex items-start gap-2 lg:gap-3">
                    <XCircle className="text-destructive mt-1 flex-shrink-0" size={18} />
                    <p className="text-base lg:text-lg font-medium text-foreground">{item.pain}</p>
                  </div>

                  {/* Arrow */}
                  <div className="flex justify-center">
                    <ArrowRight className="text-accent" size={20} />
                  </div>

                  {/* Solution */}
                  <div className="flex items-start gap-2 lg:gap-3">
                    <CheckCircle className="text-green-600 mt-1 flex-shrink-0" size={18} />
                    <p className="text-base lg:text-lg text-foreground">{item.solution}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};