import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ContactModal } from "./ContactModal";
import { WhatsAppButtons } from "./WhatsAppButtons";
import { Mail } from "lucide-react";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  showEmailOption?: boolean;
  message?: string;
}

export const CTASection = ({
  title = "Quero tudo isso agora",
  subtitle,
  showEmailOption = true,
  message
}: CTASectionProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      {(title || subtitle) && (
        <div className="text-center space-y-2">
          {title && <h3 className="text-2xl font-bold text-primary">{title}</h3>}
          {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
        </div>
      )}
      
      <div className="space-y-4">
        <WhatsAppButtons message={message} />
        
        {showEmailOption && (
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-3">ou</p>
            <Button
              variant="outline"
              onClick={() => setIsModalOpen(true)}
              className="w-full"
            >
              <Mail size={20} />
              Enviar por Email
            </Button>
          </div>
        )}
      </div>

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};