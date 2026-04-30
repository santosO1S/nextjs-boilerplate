# Viviane Almeida Studio — Site Vitrine

## Original Problem Statement
"com base informação que eu te mandei faz um site pra me e tem mais foto pra eu enviar pra você ao decorrer do tempo, com as informações gmail [nina.bahiaoff@gmail.com] o instagram [https://www.instagram.com/almeiida_sal]"

Site vitrine para o **Viviane Almeida Studio** — estúdio de beleza especializado em alisamentos e tratamentos capilares.

## User Personas
- **Cliente final (P0):** mulheres brasileiras procurando alisamento/progressiva, vindas principalmente do Instagram (mobile).
- **Viviane (proprietária):** quer um site profissional para divulgar serviços, valores e canais de contato.

## Core Requirements (Static)
- Estética moderna, editorial, fugindo do clichê dourado/preto tradicional.
- Paleta: warm sand, charcoal, champagne (`#F8F6F4`, `#2A2725`, `#9F8271`, `#C8B0A1`).
- Tipografia: Cormorant Garamond (display) + Outfit (texto).
- Mobile-first.
- Todos os CTAs principais redirecionam para o WhatsApp (5511975501809).
- Conteúdo 100% em PT-BR.

## What's Been Implemented (Dec 2025)
- **Hero** com headline editorial e CTA para WhatsApp.
- **Sobre / Bem Vinda** com biografia da Viviane e os 3 pilares (Protocolo, Saúde, Resultado).
- **Serviços** organizados em 3 grupos:
  - Alisamentos & Realinhamentos: Progressiva Orgânica (R$120+), Progressiva c/ Formol (R$150+), Retoque da Raiz (R$150-180).
  - Terapias Capilares: Reconstrução Essencial (R$100), Premium (R$160), Cauterização Essencial (R$130), Premium (R$180).
  - Protocolos Especiais (Combos): Hidratação + Escova (R$75), Progressiva + Hidratação (R$175).
- **Comprimento do Cabelo** — guia visual com Extra Curto, Curto, Médio, Longo, Extra Longo, Rapunzel.
- **Galeria** (bento grid) com fotos de resultados e ambiente.
- **Contato** dark section com Instagram (@almeiida_sal), WhatsApp (11 97550-1809), e-mail (nina.bahiaoff@gmail.com), endereço (Rua Edson Evaristo Ferreira, 89).
- **Footer** + **botão flutuante de WhatsApp** sempre visível.
- Animações suaves com framer-motion, marquee de serviços, navbar com glassmorphism.

## Tech Stack
- React 19 + Tailwind CSS + framer-motion + lucide-react
- Static site (sem backend); template FastAPI/MongoDB intacto para futuras expansões.

## Prioritized Backlog
- **P1**
  - Adicionar mais fotos reais de transformações (a usuária disse que enviará).
  - Painel admin para editar serviços/preços (ela cogitou).
  - Antes/Depois com slider interativo.
- **P2**
  - Sistema de agendamento online com calendário.
  - Página de depoimentos de clientes.
  - Blog/dicas de cuidado capilar.
  - Integração com Google Maps embed real.
  - Newsletter / captura de e-mail.

## Next Tasks
- Receber mais fotos da Viviane e popular galeria real.
- Decisão sobre painel admin (CMS).
