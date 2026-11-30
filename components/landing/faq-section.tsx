import { SectionHeading } from "@/components/landing/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = [
  {
    q: "É gratuito mesmo?",
    a: "Sim. O ModelHub não cobra nada e o código é aberto (MIT). Quando há custo de uso, é o do próprio provider, que você paga direto a ele. Muitos providers têm camada gratuita.",
  },
  {
    q: "Minhas chaves de API ficam seguras?",
    a: "As credenciais dos providers são criptografadas no servidor com AES-256-GCM e nunca voltam para o navegador. Se preferir controle total, hospede sua própria instância.",
  },
  {
    q: "Preciso mudar meu código?",
    a: "Não. Troque a base URL para https://www.modelhub.com.br/v1 e use uma API key do ModelHub. O formato de request e resposta é o mesmo da OpenAI.",
  },
  {
    q: 'Como o "model": "auto" escolhe o modelo?',
    a: "Cada pergunta recebe um score de complexidade (tamanho, código, matemática, número de etapas, entre outros sinais) e cai em um de quatro níveis. Você define no dashboard qual modelo atende cada nível. Se ele falhar, o próximo candidato assume.",
  },
  {
    q: "Funciona com Cursor, Cline, Kilo Code e afins?",
    a: "Funciona com qualquer ferramenta que aceite um endpoint OpenAI-compatível com base URL configurável.",
  },
  {
    q: "O que é MCP?",
    a: "Model Context Protocol é um padrão aberto para expor ferramentas a modelos de IA. Conecte um servidor MCP por URL nas configurações e o agente passa a usar as ferramentas dele.",
  },
  {
    q: "Posso hospedar eu mesmo?",
    a: "Pode. É um app Next.js com Postgres (Neon). Clique em Deploy na Vercel, configure as variáveis de ambiente do README e aplique as migrations.",
  },
] as const;

export function FaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-6 py-24 md:py-32">
      <SectionHeading
        className="landing-reveal"
        align="center"
        title={
          <>
            Perguntas <strong>frequentes</strong>
          </>
        }
      />
      <Accordion type="single" collapsible className="landing-reveal mt-12">
        {FAQ.map((item) => (
          <AccordionItem key={item.q} value={item.q}>
            <AccordionTrigger className="py-5 text-base">{item.q}</AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-muted-foreground">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
