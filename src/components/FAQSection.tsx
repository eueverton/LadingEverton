import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

export const FAQSection = () => {
  const faqs = [
    {
      question: "Preciso ter muitos seguidores para começar?",
      answer: "Não! Nosso foco é atrair seguidores certos, não apenas números. Trabalhamos com qualidade sobre quantidade, criando uma base de seguidores realmente interessados no que você oferece. Muitos dos nossos clientes começaram com poucos seguidores e hoje têm comunidades engajadas e que geram resultados reais."
    },
    {
      question: "Posso contratar só um dos serviços?",
      answer: "Sim! Você pode escolher entre Gestão de Redes Sociais, Audiovisual ou Tráfego Pago — ou combinar soluções. Analisamos sua situação atual e recomendamos a melhor estratégia para seus objetivos e orçamento. Muitos clientes começam com um serviço e expandem conforme veem os resultados."
    },
    {
      question: "O tráfego pago é para qualquer negócio?",
      answer: "Ele é mais eficaz para quem já tem estrutura de atendimento pronta e capacidade para receber novos clientes. Antes de iniciar qualquer campanha, fazemos uma análise rápida do seu negócio, infraestrutura e objetivos para garantir que o investimento traga o retorno esperado. Se identificarmos que não é o momento ideal, te orientamos sobre o que desenvolver primeiro."
    },
    {
      question: "Quanto tempo demora para ver resultados?",
      answer: "Depende do segmento e objetivos, mas nossos clientes costumam notar evolução já nos primeiros meses. Para gestão de redes sociais, melhorias no engajamento aparecem em 30-45 dias. Para tráfego pago, resultados podem aparecer em 2-4 semanas. O importante é termos expectativas alinhadas desde o início."
    },
    {
      question: "Vocês trabalham apenas com profissionais da saúde?",
      answer: "Não! Embora tenhamos muita experiência com médicos, dentistas e profissionais da saúde, também atendemos advogados, terapeutas, consultores, coaches e outros profissionais liberais. Nossa metodologia se adapta a diferentes segmentos, sempre respeitando as particularidades de cada área."
    },
    {
      question: "Como funciona o acompanhamento dos resultados?",
      answer: "Fazemos reuniões mensais para apresentar relatórios detalhados com métricas, crescimento, engajamento e resultados alcançados. Você terá acesso a dashboards em tempo real e estaremos sempre disponíveis para esclarecer dúvidas e ajustar estratégias conforme necessário."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <HelpCircle className="text-accent" size={32} />
            <h2 className="text-3xl lg:text-5xl font-bold text-primary">
              Respondendo suas{" "}
              <span className="text-accent">principais dúvidas</span>
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Sabemos que você tem perguntas. Aqui estão as respostas para as dúvidas mais comuns dos nossos clientes.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border border-border rounded-2xl px-6 shadow-elegant bg-card"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-primary hover:text-accent transition-colors py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground mb-6">
            Ainda tem dúvidas? Fale conosco diretamente!
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://wa.me/5598984992661?text=Olá! Tenho algumas dúvidas sobre os serviços da Everton Comunicação. Podem me ajudar?"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-green-600 text-white px-6 py-3 rounded-xl font-semibold text-center hover:bg-green-700 transition-colors"
              >
                WhatsApp 1
              </a>
              <a
                href="https://wa.me/5598985554326?text=Olá! Tenho algumas dúvidas sobre os serviços da Everton Comunicação. Podem me ajudar?"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-green-600 text-white px-6 py-3 rounded-xl font-semibold text-center hover:bg-green-700 transition-colors"
              >
                WhatsApp 2
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};