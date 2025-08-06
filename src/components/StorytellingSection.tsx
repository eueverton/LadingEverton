import teamImage from "@/assets/team-working.jpg";

export const StorytellingSection = () => {
  return (
    <section className="py-12 lg:py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={teamImage}
                alt="Equipe Everton trabalhando junta"
                className="w-full h-[300px] lg:h-[400px] object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-4 lg:space-y-6 text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-primary">
              De conteúdos{" "}
              <span className="text-muted-foreground line-through">sem vida</span>{" "}
              para um{" "}
              <span className="text-accent">posicionamento que gera autoridade</span>{" "}
              e resultados
            </h2>

            <p className="text-base lg:text-lg text-foreground leading-relaxed">
              Nós sabemos como é frustrante investir tempo e dinheiro em conteúdos que não trazem retorno. 
              Foi por isso que criamos a{" "}
              <strong className="text-accent">Everton Comunicação Criativa</strong>: 
              para mostrar que é possível unir estratégia, criatividade e profissionalismo em cada detalhe.
            </p>

            <p className="text-base lg:text-lg text-foreground leading-relaxed">
              Hoje, ajudamos{" "}
              <strong className="text-accent">
                médicos, clínicas de saúde, dentistas, nutricionistas, advogados, terapeutas
              </strong>{" "}
              e outros profissionais a se tornarem{" "}
              <strong className="text-primary">referências de verdade no digital</strong>.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">+5</div>
                <p className="text-sm text-muted-foreground">Anos de experiência</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">+100</div>
                <p className="text-sm text-muted-foreground">Clientes atendidos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};