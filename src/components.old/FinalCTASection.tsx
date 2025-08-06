import { Button } from "@/components/ui/button";
import { CTASection } from "./CTASection";
import { Clock, TrendingUp, Users } from "lucide-react";
import teamImage from "@/assets/team-working.jpg";

export const FinalCTASection = () => {
  return (
    <section className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 text-center lg:text-left">
            <h2 className="text-3xl lg:text-6xl font-bold text-primary leading-tight">
              Profissionais como você já estão se destacando.{" "}
              <span className="text-accent">E você, vai esperar?</span>
            </h2>

            <p className="text-xl text-muted-foreground leading-relaxed">
              Cada dia que passa, seus concorrentes estão construindo autoridade e ganhando espaço no digital. 
              Não adie mais. <strong className="text-accent">Essa é a sua hora</strong> de transformar sua presença online.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8">
              <div className="text-center space-y-2">
                <Clock className="w-8 h-8 text-accent mx-auto" />
                <div className="text-2xl font-bold text-primary">Hoje</div>
                <p className="text-sm text-muted-foreground">é o melhor dia para começar</p>
              </div>
              <div className="text-center space-y-2">
                <TrendingUp className="w-8 h-8 text-accent mx-auto" />
                <div className="text-2xl font-bold text-primary">+150%</div>
                <p className="text-sm text-muted-foreground">crescimento médio dos clientes</p>
              </div>
              <div className="text-center space-y-2">
                <Users className="w-8 h-8 text-accent mx-auto" />
                <div className="text-2xl font-bold text-primary">+100</div>
                <p className="text-sm text-muted-foreground">profissionais transformados</p>
              </div>
            </div>

            <div className="bg-background/90 backdrop-blur-sm rounded-2xl p-8 space-y-6">
              <h3 className="text-2xl font-bold text-primary text-center">
                🚀 Quero tudo isso agora
              </h3>
              <CTASection
                subtitle="Escolha a forma mais conveniente para começar sua transformação digital hoje mesmo!"
                showEmailOption={true}
                message="Olá! Estou pronto(a) para transformar minha presença digital e quero começar agora! Vamos conversar?"
              />
            </div>
          </div>

          {/* Image + Badge */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={teamImage}
                alt="Equipe Everton em ação"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-6 -left-6 bg-accent text-accent-foreground px-6 py-3 rounded-2xl font-bold shadow-elegant transform rotate-[-5deg] hover:rotate-0 transition-transform">
              ⭐ + 5 anos de experiência
            </div>
            
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground px-6 py-3 rounded-2xl font-bold shadow-elegant transform rotate-[5deg] hover:rotate-0 transition-transform">
              🏆 + 100 clientes satisfeitos
            </div>

            <div className="absolute top-1/2 -right-12 transform -translate-y-1/2 bg-background border border-border px-4 py-2 rounded-full shadow-lg hidden lg:block">
              <div className="text-sm font-semibold text-accent">Sua hora é agora! 🚀</div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 pt-12 border-t border-accent/20">
          <p className="text-lg text-muted-foreground mb-6">
            💡 <strong className="text-accent">Dica importante:</strong> Os primeiros que agem sempre saem na frente. 
            Seja um deles.
          </p>
          
          <div className="inline-flex items-center gap-2 bg-accent/10 px-6 py-3 rounded-full">
            <span className="text-accent font-semibold">Garantia de satisfação</span>
            <span className="text-muted-foreground">• Resultados ou seu dinheiro de volta</span>
          </div>
        </div>
      </div>
    </section>
  );
};