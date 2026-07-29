/* Dados iniciais dos serviços - usados só como seed do Supabase (scripts/seed.ts).
 * Em runtime os serviços vêm do banco via src/hooks/useServices.ts. */

/* Imagens dos serviços */
import serviceSobrancelha from "@/assets/service-sobrancelha.jpg";
import serviceManicure from "@/assets/service-manicure.jpg";
import serviceProgressiva from "@/assets/service-progressiva.jpg";
import serviceUnhaGel from "@/assets/service-unha-gel.jpg";

export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  icon: string;
  image: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

export const services: Service[] = [
  {
    id: "sobrancelha",
    name: "Designer de Sobrancelha",
    description: "Modelagem personalizada para realçar seu olhar com técnicas precisas e delicadas.",
    price: "A partir de R$ 35",
    duration: "30 min",
    icon: "Eye",
    image: serviceSobrancelha,
  },
  {
    id: "manicure",
    name: "Manicure & Pedicure",
    description: "Cuidado completo para suas unhas com esmaltação impecável e hidratação.",
    price: "A partir de R$ 40",
    duration: "1h",
    icon: "Sparkles",
    image: serviceManicure,
  },
  {
    id: "progressiva",
    name: "Progressiva",
    description: "Alisamento profissional que deixa seus fios lisos, brilhantes e saudáveis.",
    price: "A partir de R$ 150",
    duration: "2h30",
    icon: "Wind",
    image: serviceProgressiva,
  },
  {
    id: "unha-gel",
    name: "Unha de Gel",
    description: "Alongamento e fortalecimento com acabamento natural e durabilidade excepcional.",
    price: "A partir de R$ 120",
    duration: "2h",
    icon: "Gem",
    image: serviceUnhaGel,
  },
];
