import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

export const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Dr. Ana Carolina Silva",
      role: "Dermatologista",
      content: "Antes da Everton, meu Instagram tinha 800 seguidores e poucos agendamentos. Em 6 meses, chegamos a 5.2k seguidores e triplicamos os agendamentos. A equipe entende perfeitamente como comunicar autoridade médica.",
      rating: 5,
      image: "👩‍⚕️"
    },
    {
      id: 2,
      name: "Lucas Mendes",
      role: "Advogado Criminalista",
      content: "O trabalho de tráfego pago da Everton mudou meu escritório. Em 3 meses, tivemos 60% mais consultas qualificadas. A análise prévia que fizeram foi fundamental para o sucesso da estratégia.",
      rating: 5,
      image: "👨‍💼"
    },
    {
      id: 3,
      name: "Dra. Mariana Costa",
      role: "Nutricionista",
      content: "Os vídeos que a Everton produz para mim são incríveis! Aumento de 150% no engajamento e muito mais reconhecimento na área. Recomendo de olhos fechados!",
      rating: 5,
      image: "👩‍⚕️"
    },
    {
      id: 4,
      name: "Dr. Rafael Santos",
      role: "Dentista",
      content: "Finalmente encontrei uma agência que entende o mercado da saúde. Meu consultório estava sem pacientes novos há meses. Com a gestão da Everton, voltamos a ter agenda lotada.",
      rating: 5,
      image: "👨‍⚕️"
    }
  ];

  return (
    <section className="py-20 bg-gradient-section">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">
            Eles confiaram. Eles cresceram.{" "}
            <span className="text-accent">Agora é a sua vez.</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Descubra como profissionais como você transformaram suas carreiras com nossa ajuda.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="border-border shadow-elegant bg-card/80 backdrop-blur-sm hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="text-4xl">{testimonial.image}</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-primary text-lg">{testimonial.name}</h4>
                    <p className="text-accent font-medium">{testimonial.role}</p>
                  </div>
                  <Quote className="text-accent/30" size={24} />
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-muted-foreground italic leading-relaxed">
                  "{testimonial.content}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-6 py-3 rounded-full">
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-accent">4.9/5</span>
            <span className="text-muted-foreground">baseado em +50 avaliações</span>
          </div>
        </div>
      </div>
    </section>
  );
};