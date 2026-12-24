# Caio Motta Studio — Portfólio Demonstrativo de Design Digital & UX

Portfólio interativo criado como referência demonstrativa de **Design Digital, Websites Autorais, Coreografia de Animações, Leis de UX e Heurísticas de Usabilidade**, publicado diretamente via **GitHub Pages**.

🌐 **Acesse online:** https://nicotxt.github.io/portfolio-design-digital-demo/

---

## O que esta página demonstra

- **Modo Raio-X de Arquitetura (`Alt + X` ou botão no topo):** revela ao vivo anotações de grid, alvos da Lei de Fitts, contrastes WCAG e heurísticas aplicadas na própria interface do portfólio.
- **Tema Duplo Editorial (Alabaster Claro & Obsidian Escuro) + Controle de Movimento Reduzido (`WCAG 2.3.3`).**
- **Palco Hero Cinético:** canvas responsivo com curvas topográficas que reagem à velocidade e posição do cursor, cortina de entrada, tipografia fluida com `clamp()` e cursor magnético contextual.
- **5 Estudos de Caso Completos:** filtro por categoria + modal lateral com **comparador interativo Antes × Depois** (slider de arraste), métricas e heurísticas aplicadas.
- **Laboratório Vivo de Leis de UX (5 experimentos jogáveis):**
  1. **Lei de Fitts** — medição real de tempo de clique (`ms`) e Índice de Dificuldade de Shannon ($ID = \log_2(D/W + 1)$).
  2. **Lei de Hick-Hyman** — benchmark comparando Modo Caos (16 opções soltas) vs. Modo Agrupado (4 grupos semânticos).
  3. **Princípios da Gestalt em Movimento** — Proximidade, Similaridade, Continuidade, Fechamento e Figura-Fundo animados.
  4. **Curvas de Easing & Física Spring** — visualizador SVG + elemento em movimento real (Linear, Expo Out, Spring, Antecipação).
  5. **Contraste WCAG & Escala Tipográfica Modular** — cálculo real de luminância (AA/AAA) + slider de razão harmônica.
- **As 10 Heurísticas de Jakob Nielsen:** acordeão completo onde **cada uma das 10 heurísticas possui uma micro-demonstração funcional inline**.
- **Anatomia de Microinterações:** 6 estudos táteis clicáveis e arrastáveis (Switch Spring com *Squash & Stretch*, Botão Morphing, Skeleton Shimmer, Swipe-to-Archive elástico com Undo, Luz Especular direcional e Controle Segmentado FLIP).
- **Design System Vivo:** tokens de cor com clique-para-copiar, espécime tipográfico e escala espacial de 8pt.
- **Linha do Tempo do Processo Criativo:** traçado SVG animado em sincronia com o scroll.
- **Briefing Interativo:** formulário demonstrativo aplicando Prevenção de Erros (Heurística #5) e Recuperação Diagnóstica (Heurística #9).

## Arquitetura

Projeto estático sem dependências externas pesadas — HTML5 semântico, CSS Custom Properties modulares (`css/tokens.css`, `css/styles.css`) e JavaScript Vanilla ES6+ (`js/data.js`, `js/app.js`).
