<!--
  Página "Caí num golpe, e agora?". Rota: /cai-num-golpe
  Plano: docs/planos/08-cai-num-golpe.md

  Passo a passo do que fazer depois de cair em um golpe, com os textos de
  src/data/cai-num-golpe.js. Tudo fica visível, sem sanfona: quem está
  nervoso não precisa descobrir onde tocar para ver as orientações.
  A página não tem simulado e não conta no progresso.

  Hierarquia de títulos: h1 da página, h2 em cada seção e h3 em cada card
  de situação, para o leitor de tela pular entre eles.
-->
<template>
  <q-page class="q-pa-md">
    <article class="conteudo-limitado pilha pilha--grande">
      <q-btn
        to="/"
        flat
        no-caps
        icon="arrow_back"
        label="Voltar para o início"
        class="botao-principal self-start"
      />

      <header class="pilha">
        <h1>{{ orientacoes.titulo }}</h1>
        <p class="golpe__introducao">
          <TextoRico :texto="orientacoes.introducao" />
        </p>
      </header>

      <!-- Sem vermelho: o laranja de destaque chama atenção sem assustar -->
      <CaixaDestaque
        :titulo="orientacoes.passos.titulo"
        :icone="orientacoes.passos.icone"
      >
        <ListaDicas :itens="orientacoes.passos.itens" numerada />
      </CaixaDestaque>

      <section aria-labelledby="titulo-situacoes" class="pilha">
        <div>
          <h2 id="titulo-situacoes">{{ orientacoes.situacoes.titulo }}</h2>
          <p class="q-mt-sm q-mb-none">{{ orientacoes.situacoes.texto }}</p>
        </div>

        <!-- 1 coluna no celular e no tablet, 2 no desktop -->
        <ul class="golpe__situacoes">
          <li v-for="card in orientacoes.situacoes.cards" :key="card.titulo">
            <CaixaDestaque
              :titulo="card.titulo"
              :icone="card.icone"
              :nivel="3"
              variante="clara"
            >
              <ListaDicas :itens="card.itens" />
            </CaixaDestaque>
          </li>
        </ul>
      </section>

      <!-- Lado a lado no desktop, em coluna no celular -->
      <div class="golpe__duas-colunas">
        <CaixaDestaque
          :titulo="orientacoes.acompanhamento.titulo"
          :icone="orientacoes.acompanhamento.icone"
        >
          <p class="q-mt-none q-mb-md">
            {{ orientacoes.acompanhamento.texto }}
          </p>
          <ListaDicas :itens="orientacoes.acompanhamento.itens" />
        </CaixaDestaque>

        <!-- Esta página já é o passo a passo: sem o link para ela mesma -->
        <CaixaAjuda :link-passo-a-passo="false">
          <p class="q-mt-md q-mb-none">
            <TextoRico :texto="orientacoes.outrosContatos" />
          </p>
        </CaixaAjuda>
      </div>

      <p class="golpe__fechamento">
        <TextoRico :texto="orientacoes.fechamento" />
      </p>

      <q-btn
        to="/"
        outline
        icon="home"
        label="Voltar para o início"
        no-caps
        class="botao-principal golpe__voltar"
      />
    </article>
  </q-page>
</template>

<script>
import CaixaAjuda from '@/components/CaixaAjuda.vue'
import CaixaDestaque from '@/components/CaixaDestaque.vue'
import ListaDicas from '@/components/ListaDicas.vue'
import TextoRico from '@/components/TextoRico.vue'
import orientacoes from '@/data/cai-num-golpe'

export default {
  name: 'PaginaCaiNumGolpe',

  components: { CaixaAjuda, CaixaDestaque, ListaDicas, TextoRico },

  data() {
    return {
      orientacoes
    }
  }
}
</script>

<style lang="scss" scoped>
.golpe__introducao {
  margin: 0;
  font-size: 1.375rem;
}

// Lista semântica sem os marcadores visuais
.golpe__situacoes {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (min-width: $breakpoint-md-min) {
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
  }

  // Cards da mesma linha com a mesma altura
  .caixa-destaque {
    height: 100%;
  }
}

// Alinhadas pelo topo: "Onde pedir ajuda" é bem mais alta, e esticar a
// outra caixa deixaria um espaço vazio grande.
.golpe__duas-colunas {
  display: grid;
  grid-template-columns: 1fr;
  align-items: start;
  gap: 1.5rem;

  @media (min-width: $breakpoint-md-min) {
    grid-template-columns: 1fr 1fr;
  }
}

.golpe__fechamento {
  margin: 0;
  font-size: 1.375rem;
}

// No celular, o botão ocupa a largura toda (alvo de toque maior).
.golpe__voltar {
  width: 100%;
  max-width: 360px;
  align-self: center;
}
</style>
