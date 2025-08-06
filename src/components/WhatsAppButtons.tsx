import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MessageCircle } from "lucide-react";

interface WhatsAppButtonsProps {
  message?: string;
}

export const WhatsAppButtons = ({ 
  message = "Olá! Gostaria de saber mais sobre os serviços da Everton Comunicação Criativa."
}: WhatsAppButtonsProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const phone1 = "5598984992661";
  const phone2 = "5598985554326";
  
  const openWhatsApp = (phone: string) => {
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${phone}?text=${encodedMessage}`;
    window.open(url, "_blank");
    setIsModalOpen(false);
  };

  return (
    <>
      <Button
        variant="cta"
        onClick={() => setIsModalOpen(true)}
        className="w-full"
      >
        <MessageCircle size={20} />
        Quero tudo isso agora!
      </Button>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-center text-primary">Escolha o WhatsApp para conversa</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-3 pt-4">
            <Button
              variant="whatsapp"
              onClick={() => openWhatsApp(phone1)}
              className="w-full"
            >
              <MessageCircle size={20} />
              WhatsApp - Número 1
            </Button>
            <Button
              variant="whatsapp"
              onClick={() => openWhatsApp(phone2)}
              className="w-full"
            >
              <MessageCircle size={20} />
              WhatsApp - Número 2
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};