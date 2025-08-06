import { Button } from "@/components/ui/button";
import { CTASection } from "./CTASection";
import heroImage from "@/assets/hero-video-placeholder.jpg";

export const HeroSection = () => {
  return (
    <section className="min-h-screen bg-gradient-hero flex items-center">
      <div className="container mx-auto px-4 lg:px-6 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-primary leading-tight">
              Conteúdos que unem{" "}
              <span className="text-[#EDE6DF]">criatividade e resultado</span>{" "}
              do seu jeito
              <span className="text-[#EDE6DF]"> (com um toque nosso)</span>,
              para o seu público.
            </h1>
            
            <p className="text-lg lg:text-xl text-foreground max-w-2xl mx-auto lg:mx-0">
              Transformamos sua presença digital com estratégia, criatividade e resultados reais.
            </p>

            <div className="max-w-md mx-auto lg:mx-0">
              <CTASection 
                showEmailOption={true}
                message="Olá! Vi o site da Everton Comunicação e quero saber mais sobre como vocês podem me ajudar a transformar minha presença digital!"
              />
            </div>
          </div>

          {/* Video/Image Placeholder */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={heroImage}
                alt="Equipe Everton Comunicação em ação"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Button
                  size="lg"
                  className="bg-white/90 text-primary hover:bg-white hover:scale-110 rounded-full w-20 h-20 transition-all"
                  onClick={() => {
                    // Em produção, aqui seria reproduzido o vídeo real
                    console.log("Play video");
                  }}
                >
                  <svg
                    className="w-8 h-8 ml-1"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </Button>
              </div>
            </div>

            {/* Badge */}
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-accent text-accent-foreground px-6 py-2 rounded-full font-semibold shadow-lg">
              + 5 anos transformando profissionais
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};