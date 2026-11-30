<!--
  Lista de dicas no estilo das cartilhas: itens com "»" e subitens com "▪".
  Os textos aceitam a marcação do TextoRico (negrito e termos do glossário).

  Com a prop `numerada`, vira uma lista em ordem (ol), com o número em um
  círculo no lugar do "»". Usada quando a ordem importa, como nos passos
  de "Caí num golpe, e agora?".
-->
<template>
  <component
    :is="numerada ? 'ol' : 'ul'"
    class="lista-dicas"
    :class="{ 'lista-dicas--numerada': numerada }"
    role="list"
  >
    <li v-for="(item, indice) in itens" :key="indice" class="lista-dicas__item">
      <TextoRico :texto="item.texto" />

      <ul v-if="item.subitens?.length" class="lista-dicas__subitens">
        <li v-for="(subitem, indiceSub) in item.subitens" :key="indiceSub">
          <TextoRico :texto="subitem" />
        </li>
      </ul>
    </li>
  </component>
</template>

<script>
import TextoRico from '@/components/TextoRico.vue'

export default {
  name: 'ListaDicas',

  components: { TextoRico },

  props: {
    // Itens no formato { texto, subitens?: [texto] }
    itens: {
      type: Array,
      required: true
    },

    // Lista em ordem (1, 2, 3...) em vez de marcadores "»"
    numerada: {
      type: Boolean,
      default: false
    }
  }
}
</script>

<style lang="scss" scoped>
.lista-dicas,
.lista-dicas__subitens {
  margin: 0;
  padding: 0;
  list-style: none;
}

.lista-dicas {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

// Marcadores feitos com ::before para usar os símbolos das cartilhas.
.lista-dicas__item {
  position: relative;
  padding-left: 1.75rem;

  &::before {
    content: '»';
    position: absolute;
    left: 0;
    color: var(--cor-destaque-texto);
    font-weight: 900;
  }
}

// Variante numerada: número branco em círculo terroso (5,4:1).
// O número vem de um contador CSS, lido pelo leitor de tela junto com o item.
.lista-dicas--numerada {
  counter-reset: passo;
  gap: 1rem;

  > .lista-dicas__item {
    counter-increment: passo;
    min-height: 2.25rem;
    padding-left: 3.25rem;

    &::before {
      content: counter(passo);
      top: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2.25rem;
      height: 2.25rem;
      border-radius: 50%;
      background: var(--cor-destaque-texto);
      color: #fff;
      line-height: 1;
    }
  }
}

.lista-dicas__subitens {
  margin-top: 0.25rem;

  li {
    position: relative;
    padding-left: 1.5rem;

    &::before {
      content: '▪';
      position: absolute;
      left: 0.25rem;
    }
  }
}
</style>
