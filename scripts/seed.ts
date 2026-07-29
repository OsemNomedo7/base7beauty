/* Popula o Supabase com dados fictícios de demonstração (serviços + conteúdo institucional).
 * Rodar uma única vez, localmente:
 *   SUPABASE_SERVICE_ROLE_KEY=<sua-service-role-key> npm run seed
 * A service_role key nunca deve ir para .env.local nem ser commitada. */
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error(
    "Defina VITE_SUPABASE_URL (em .env.local) e SUPABASE_SERVICE_ROLE_KEY (só na variável de ambiente da chamada) antes de rodar."
  );
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

/* Imagens que hoje são assets importados (bundlados pelo Vite) viram arquivos
 * estáticos em public/, pra poderem ser referenciadas por URL fixa no banco. */
const STATIC_IMAGES = [
  { src: "service-sobrancelha.jpg", destDir: "services" },
  { src: "service-manicure.jpg", destDir: "services" },
  { src: "service-progressiva.jpg", destDir: "services" },
  { src: "service-unha-gel.jpg", destDir: "services" },
];

function copyStaticImages() {
  const srcDir = path.resolve(__dirname, "../src/assets");
  for (const { src, destDir } of STATIC_IMAGES) {
    const outDir = path.resolve(__dirname, "../public/images", destDir);
    fs.mkdirSync(outDir, { recursive: true });
    fs.copyFileSync(path.join(srcDir, src), path.join(outDir, src));
  }
}

const services = [
  {
    name: "Designer de Sobrancelha",
    description:
      "Modelagem personalizada para realçar seu olhar com técnicas precisas e delicadas.",
    price: "A partir de R$ 35",
    duration: "30 min",
    icon: "Eye",
    image: "/images/services/service-sobrancelha.jpg",
  },
  {
    name: "Manicure & Pedicure",
    description:
      "Cuidado completo para suas unhas com esmaltação impecável e hidratação.",
    price: "A partir de R$ 40",
    duration: "1h",
    icon: "Sparkles",
    image: "/images/services/service-manicure.jpg",
  },
  {
    name: "Progressiva",
    description:
      "Alisamento profissional que deixa seus fios lisos, brilhantes e saudáveis.",
    price: "A partir de R$ 150",
    duration: "2h30",
    icon: "Wind",
    image: "/images/services/service-progressiva.jpg",
  },
  {
    name: "Unha de Gel",
    description:
      "Alongamento e fortalecimento com acabamento natural e durabilidade excepcional.",
    price: "A partir de R$ 120",
    duration: "2h",
    icon: "Gem",
    image: "/images/services/service-unha-gel.jpg",
  },
];

const homeHeroSlides = [
  {
    image:
      "https://farmaciaprimavita.com.br/wp-content/uploads/2023/01/woman-a-beauty-salon-making-cosmetic-procedures-scaled.jpg",
    subtitle: "Estética e bem-estar",
    title: "SEU SALÃO,",
    highlight: "SEU SISTEMA",
    description:
      "Site, agendamento online e painel administrativo em uma única plataforma para o seu salão ou clínica.",
    ctaLabel: "Agendar agora",
    ctaLink: "/estetica",
  },
  {
    image:
      "https://abisa.com.br/site/wp-content/uploads/Beleza-ao-fazer-compras-as-mulheres-prestam-atencao-aos-especialistas-homens-sites-.jpeg",
    subtitle: "Estética e cuidados",
    title: "CUIDE-SE",
    highlight: "VOCÊ MERECE",
    description:
      "Serviços de estética personalizados para realçar o que há de mais bonito em você.",
    ctaLabel: "Ver serviços",
    ctaLink: "/estetica",
  },
];

const homeInstitutional = {
  title: "Mais do que estética, uma",
  highlight: "experiência",
  description:
    "Com o BASE7WEB Beauty System, seu salão ganha um site profissional, agendamento online sem conflitos de horário e um painel simples para gerenciar tudo — serviços, agendamentos, conteúdo e métricas.",
};

const sobrePage = {
  heroTitle: "Nossa",
  heroHighlight: "História",
  historiaTitle: "Sobre o",
  historiaHighlight: "BASE7WEB Beauty System",
  paragraphs: [
    "Este é um ambiente de demonstração do BASE7WEB Beauty System, uma plataforma completa para salões de beleza e clínicas de estética apresentarem seus serviços, receberem agendamentos online e gerenciarem tudo por um painel administrativo próprio.",
    "Cada salão ou clínica que adota o sistema personaliza os serviços, textos, imagens e número de WhatsApp direto pelo painel — sem depender de um desenvolvedor para cada ajuste.",
  ],
  missao:
    "Dar a salões e clínicas de estética uma presença digital profissional, com agendamento online confiável e fácil de gerenciar.",
  visao:
    "Ser a plataforma de referência para pequenos e médios negócios de beleza que querem vender e agendar online sem complicação.",
  valores:
    "Simplicidade, confiabilidade e cuidado com os detalhes que fazem a diferença no dia a dia de quem atende.",
};

async function seed() {
  copyStaticImages();

  console.log(`Inserindo ${services.length} serviços...`);
  const { error: servicesError } = await supabase
    .from("services")
    .insert(services);
  if (servicesError) throw servicesError;

  console.log("Inserindo conteúdo institucional...");
  const { error: contentError } = await supabase.from("site_content").insert([
    { key: "home_hero_slides", value: homeHeroSlides },
    { key: "home_institutional", value: homeInstitutional },
    { key: "sobre_page", value: sobrePage },
  ]);
  if (contentError) throw contentError;

  console.log("Seed concluído.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
