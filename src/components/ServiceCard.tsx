/* Card de serviço vertical com foto, descrição e botão de agendar */
import { Service } from "@/data/services";

interface ServiceCardProps {
  service: Service;
  onBook: (service: Service) => void;
}

const ServiceCard = ({ service, onBook }: ServiceCardProps) => {
  return (
    <div className="card-hover bg-card rounded-2xl border border-border overflow-hidden flex flex-col">
      {/* Imagem do serviço */}
      <div className="aspect-square overflow-hidden">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Conteúdo */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{service.name}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-3 flex-1">
          {service.description}
        </p>

        {/* Preço e duração */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
          <span className="font-medium text-primary">{service.price}</span>
          <span>•</span>
          <span>{service.duration}</span>
        </div>

        {/* Botão agendar */}
        <button
          onClick={() => onBook(service)}
          className="btn-hero w-full text-sm"
        >
          Agendar
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
