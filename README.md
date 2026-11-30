# Navega Seguro

**Ambiente virtual de treinamento para que pessoas idosas aprendam a reconhecer, evitar e reagir a golpes digitais, praticando em simulações seguras.**

O Navega Seguro funciona no navegador do celular, do tablet ou do computador, sem instalação e sem cadastro. Cada módulo mostra como um golpe acontece, ensina os sinais de alerta e termina com um simulado. Nele, a pessoa decide o que faria diante de uma conversa falsa e recebe uma explicação na hora.

<p align="center">
  <img src=".github/readme/home-desktop.png" alt="Tela inicial do Navega Seguro, com a saudação e os cards dos golpes: Mensagem de Gerente do Banco, SMS da Operadora e Mensagem do INSS" width="760">
</p>

> Projeto desenvolvido como Trabalho de Conclusão de Curso (TCC) no Instituto Federal do Paraná (IFPR), campus Londrina. Ele acompanha o artigo _Simulações de Golpes pela Internet como Estratégia de Capacitação de Pessoas Idosas na Prevenção de Fraudes Digitais_.

---

## Por que este projeto

As pessoas idosas estão cada vez mais conectadas. Segundo a PNAD Contínua, a proporção de pessoas com 60 anos ou mais que usam a internet passou de 44,9% em 2019 para 74,5% em 2025 ([IBGE, 2026](https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/47408-proporcao-de-usuarios-da-internet-no-pais-ultrapassou-90-da-populacao-de-10-anos-ou-mais-em-2025)).

Estar conectado, porém, não é o mesmo que saber usar a internet com segurança. Golpistas se passam por bancos, empresas e órgãos públicos e exploram a confiança, o medo e a pressa para levar a vítima a passar dados ou dinheiro. O prejuízo vai além do financeiro: vergonha, culpa e isolamento costumam fazer a vítima esconder o que aconteceu.

Cartilhas e campanhas já explicam esses golpes, mas ler sobre um golpe não é o mesmo que estar diante dele. A própria Comissão de Valores Mobiliários aponta que exercícios de reflexão e simulações de golpes podem ser mais eficazes do que manuais de instrução tradicionais ([CVM, 2025](https://www.gov.br/investidor/pt-br/penso-logo-invisto/1-4-a-psicologia-por-tras-dos-golpes-como-vieses-comportamentais-alimentam-a-engenharia-social)).

O Navega Seguro parte dessa ideia: oferecer um lugar para **praticar a decisão** em situações fictícias, sem risco de perder nada de verdade.

**Pergunta de pesquisa:** como um ambiente virtual de treinamento baseado em simulações de golpes pela internet pode contribuir para capacitar pessoas idosas a identificar, prevenir e reagir adequadamente a tentativas de fraudes digitais?

---

## O que a plataforma oferece

### Módulos de golpes

| Módulo                           | Como o golpe chega                               | O que o golpista quer              |
| -------------------------------- | ------------------------------------------------ | ---------------------------------- |
| **Mensagem de Gerente do Banco** | WhatsApp, com um "problema urgente"              | Código, senha e um Pix             |
| **SMS da Operadora**             | SMS de pontos "vencendo hoje", com um link       | Dados do cartão, numa página falsa |
| **Mensagem do INSS**             | WhatsApp, com ameaça de bloquear a aposentadoria | Foto do documento e uma selfie     |

Os três foram escolhidos por aparecerem nos materiais de referência (cartilhas do MDHC e do CERT.br), por chegarem pelo celular e por pedirem dados diferentes. Assim, cada módulo treina sinais de alerta distintos.

Cada módulo tem uma leitura curta, de 1 a 2 minutos:

1. **Conversa no celular**, que mostra como o golpe acontece;
2. **Três sinais de alerta**, como pressa, pedido de código e número desconhecido;
3. **Como se proteger**, com até quatro atitudes curtas;
4. **Onde pedir ajuda**: Disque 100, WhatsApp do Disque Direitos Humanos e Polícia (190);
5. **Simulado**.

<p align="center">
  <img src=".github/readme/conteudo-desktop.png" alt="Página do módulo Mensagem de Gerente do Banco: à esquerda, um celular com a conversa do golpe; à direita, os três sinais de alerta e a manchete 'Gerente de verdade não pede código'" width="760">
</p>

### Simulado

O simulado mostra uma **nova conversa** do mesmo tipo de golpe e pergunta: _O que você faz?_ Há três alternativas e nenhum limite de tempo.

```mermaid
flowchart LR
    A["Nova conversa<br/>no celular"] --> B{"O que<br/>você faz?"}
    B -- "atitude mais segura" --> C["Parabéns!<br/>Conteúdo concluído"]
    B -- "atitude arriscada" --> D["Retorno acolhedor:<br/>por que é arriscado"]
    D --> E["A conversa continua<br/>e mostra o golpe"]
    E --> F{"Você já passou seus dados.<br/>E agora, o que fazer?"}
    F -- "reação certa" --> G["Elogio e convite<br/>para refazer"]
    F -- "outra opção" --> F
```

- Quando a escolha é arriscada, o retorno vem em **âmbar suave, nunca em vermelho**, com tom acolhedor e sem culpa. Em seguida, a conversa mostra o que aconteceria. No SMS, o celular exibe a **página falsa** que o link abriria.
- O segundo cenário treina a **reação**: ligar para o banco, bloquear o cartão, fazer o boletim de ocorrência.
- O módulo só conta como concluído quando a pessoa acerta logo na primeira pergunta. O progresso fica salvo no próprio navegador.

<p align="center">
  <img src=".github/readme/simulado-gerente.png" alt="Simulado do golpe do gerente de banco depois de uma escolha arriscada: caixa âmbar 'Há uma opção mais segura', a conversa continuando no celular e a nova pergunta 'Você já passou seus dados. E agora, o que fazer?'" width="760">
</p>

### Ajuda

- **Glossário**: termos como Pix, link, código de verificação e MED aparecem sublinhados e com uma lupa 🔍. Ao tocar, abre uma janela com a explicação em linguagem simples. A página Glossário reúne todos os termos, com a mesma explicação.
- **Caí num golpe, e agora?**: um passo a passo para quem já caiu, baseado no fascículo do CERT.br e na cartilha do MDHC.
  - quatro passos para fazer na hora;
  - o que fazer conforme o dado que foi passado;
  - o que acompanhar nos meses seguintes;
  - onde pedir ajuda.

<p align="center">
  <img src=".github/readme/cai-num-golpe-mobile.png" alt="Página 'Caí num golpe, e agora?' no celular: mensagem 'Não é culpa sua' e a lista numerada 'Faça agora, nesta ordem'" width="300">
</p>

---

## Acessibilidade e linguagem

O público é formado por pessoas idosas, muitas com pouca familiaridade com tecnologia. Por isso, a acessibilidade orienta todo o projeto.

**Diretrizes da WCAG 2.2, nível AA**

- contraste mínimo de 4,5:1 entre texto e fundo;
- texto que acompanha o zoom do navegador;
- navegação por teclado, com foco sempre visível;
- a cor nunca é o único sinal de uma informação;
- simulados sem limite de tempo;
- áreas de toque de 48 × 48 pixels.

**Escolhas para o público idoso**

- texto base de 20 pixels e espaçamento confortável entre as linhas;
- palavras sem hifenização;
- nenhuma janela que abre sozinha;
- conversas do celular em texto real, lidas pelo leitor de tela.

**Linguagem**

- fala direto com o leitor ("você"), em frases curtas;
- tom acolhedor: a vítima nunca é tratada como ingênua;
- siglas e termos em inglês sempre aparecem com a lupa do glossário.

**Testes automáticos (30/11/2026)**

- **Lighthouse:** nota 100 em acessibilidade em todas as páginas, no celular e no computador.
- **axe:** nenhuma violação dos critérios WCAG de níveis A e AA em 20 estados da interface, nos dois tamanhos de tela. A única exceção foi um falso positivo de contraste, conferido manualmente.

Ferramentas automáticas não cobrem todos os critérios. Por isso, a avaliação com especialistas e com o público-alvo faz parte dos próximos passos.

---

## Como o projeto foi desenvolvido

O desenvolvimento seguiu o **Design Thinking**, organizado pelo modelo **Duplo Diamante**, do Design Council:

1. **Descobrir:** análise da _Cartilha de Apoio à Pessoa Idosa_ (MDHC) e da _Cartilha de Segurança para Internet_ (CERT.br) para levantar os golpes mais recorrentes, como eles abordam a vítima e as formas de prevenção.
2. **Definir:** escolha dos golpes, dos conteúdos e do roteiro de cada simulado.
3. **Desenvolver:** construção do protótipo, tela a tela, com validação em computador e celular a cada etapa.
4. **Entregar:** testes funcionais e de acessibilidade.

A validação com pessoas idosas e especialistas depende da aprovação do Comitê de Ética em Pesquisa (CEP) e ainda não foi realizada.

---

## Executar localmente

**Requisitos:** Node.js 22.12 ou superior (ou 24 / 26) e [pnpm](https://pnpm.io/).

```bash
pnpm install       # instala as dependências
pnpm dev           # servidor de desenvolvimento (abre o navegador)
pnpm build         # versão de produção em dist/spa
pnpm lint          # formata (oxfmt) e corrige (oxlint)
pnpm lint:check    # só verifica formatação e lint
```

A plataforma não tem servidor próprio nem banco de dados. A pasta `dist/spa` pode ser publicada em qualquer hospedagem de arquivos estáticos, como o GitHub Pages, porque as rotas usam o modo _hash_ (`/#/...`).

### Tecnologias

- [Vue 3](https://vuejs.org/), com Options API
- [Quasar 2](https://quasar.dev/), via `@quasar/app-vite`
- [Pinia](https://pinia.vuejs.org/), para o progresso, salvo no `LocalStorage` do navegador
- [Vue Router](https://router.vuejs.org/), com rotas geradas a partir dos arquivos de `src/pages/`
- oxfmt e oxlint, para formatação e lint

### Estrutura

```
src/
├── data/
│   ├── conteudos/        um arquivo por golpe: texto, conversa, sinais e simulado
│   ├── glossario.js      fonte única das explicações (página Glossário e lupas)
│   └── cai-num-golpe.js  textos da página "Caí num golpe, e agora?"
├── components/           peças reutilizáveis (celular, cards, caixas, simulado)
├── pages/                páginas; as rotas vêm dos nomes dos arquivos
├── stores/progresso.js   módulos concluídos
└── css/                  cores, fontes e tamanhos de acessibilidade
```

### Como adicionar um golpe

Os conteúdos são **dados**, não páginas. Um golpe novo não exige criar tela nem componente:

1. Crie um arquivo em `src/data/conteudos/`, seguindo o formato documentado no topo de [`index.js`](src/data/conteudos/index.js) e o exemplo de [`mensagem-gerente-banco.js`](src/data/conteudos/mensagem-gerente-banco.js).
2. Registre o arquivo na lista de `index.js`. A ordem da lista é a ordem dos cards na tela inicial.
3. Se o texto usar palavras difíceis, marque-as com `[[id-do-termo|texto]]` e inclua o termo em [`glossario.js`](src/data/glossario.js).

O texto novo deve seguir as regras de [Acessibilidade e linguagem](#acessibilidade-e-linguagem), e o golpe precisa ter exatamente três sinais de alerta, como os demais.

---

## Próximos passos

- **Estudo exploratório com profissionais** de segurança da informação, educação, gerontologia e acessibilidade digital, para avaliar usabilidade, adequação pedagógica e acessibilidade.
- **Estudo piloto com pessoas idosas**, em ambiente controlado, para observar o engajamento, a capacidade de identificar golpes e a confiança para reagir.
- **Novos módulos**, entre os golpes citados nas referências:
  - WhatsApp clonado;
  - falso parente com número novo;
  - falso namoro;
  - links de encomenda retida ou CPF cancelado;
  - Pix recebido "por engano";
  - áudios e vídeos falsos feitos com inteligência artificial.

---

## Fontes do conteúdo

- Ministério dos Direitos Humanos e da Cidadania. [_Cartilha de Apoio à Pessoa Idosa: enfrentamento à violência patrimonial e financeira_](https://www.gov.br/mdh/pt-br/assuntos/noticias/2024/outubro/saiba-como-prevenir-a-violencia-patrimonial-e-financeira-contra-pessoas-idosas/cartilha_violencia_patrimonial_pessoa_idosa_2024.pdf), 2024.
- CERT.br. [_Fascículos da Cartilha de Segurança para Internet_](https://cartilha.cert.br/fasciculos/): "Golpes: Não se Deixe Enganar", "Golpes: Evite Fraudes" e "Golpes: Caiu? Veja o que Fazer", 2026.
- Secretaria de Comunicação Social. [_Aposentados e pensionistas não precisam ir ao banco para fazer prova de vida_](https://www.gov.br/secom/pt-br/fatos/brasil-contra-fake/noticias/2025/03/aposentados-e-pensionistas-nao-precisam-ir-ao-banco-para-fazer-prova-de-vida), 2025.
- Banco Central do Brasil. [_Registrato_](https://www.bcb.gov.br/meubc/registrato).
- W3C. [_Web Content Accessibility Guidelines (WCAG) 2.2_](https://www.w3.org/TR/WCAG22/), 2023.

---

## Autoria

- **Ezequiel Oliveira**, autor (IFPR, campus Londrina)
- **Felipe Maia**, orientador (IFPR e UEL)
