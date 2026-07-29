/* Página de Estética - listagem de serviços com agendamento */
import { useState } from "react";
import { Sparkles } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import BookingModal from "@/components/BookingModal";
import { Service } from "@/data/services";
import { useServices } from "@/hooks/useServices";

const Estetica = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const { data: services = [] } = useServices();

  return (
    <main className="pt-20 min-h-screen">
      {/* Header da página */}
      <section className="py-16 section-pink relative overflow-hidden">
        {/* Decorações flutuantes */}
        <div className="absolute top-6 left-10 w-20 h-20 rounded-full bg-primary/10 blur-2xl animate-float" />
        <div className="absolute bottom-4 right-16 w-32 h-32 rounded-full bg-rose-deep/10 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/2 left-1/3 w-2 h-2 rounded-full bg-primary/40 animate-sparkle" style={{ animationDelay: "0.5s" }} />
        <div className="absolute top-1/4 right-1/4 w-1.5 h-1.5 rounded-full bg-gold/40 animate-sparkle" style={{ animationDelay: "1s" }} />

        <div className="container mx-auto px-4 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Sparkles size={14} className="text-primary animate-pulse" />
            <p className="text-primary text-xs tracking-[0.2em] uppercase font-medium">Nossos Serviços</p>
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-semibold text-foreground mb-4">
            Estética & <span className="text-gradient-rose">Cuidados</span>
          </h1>
          <div className="gold-divider mb-4" />
          <p className="text-muted-foreground max-w-md mx-auto">
            Escolha seu serviço e agende pelo WhatsApp de forma rápida e prática.
          </p>
        </div>
      </section>

      {/* Grid de serviços */}
      <section className="py-16 relative overflow-hidden">
        {/* Glows de fundo */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-rose/40 rounded-full blur-3xl animate-rose-glow" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-pink-glow/30 rounded-full blur-3xl animate-rose-glow" style={{ animationDelay: "2s" }} />

        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onBook={setSelectedService}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Modal de agendamento */}
      {selectedService && (
        <BookingModal
          service={selectedService}
          isOpen={!!selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </main>
  );
};

export default Estetica;
