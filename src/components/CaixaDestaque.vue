<!--
  Caixa com título e fundo de destaque.
  Usada em "Como se proteger", "Onde pedir ajuda" e nas seções de
  "Caí num golpe, e agora?". O conteúdo vai no slot.

  Variantes:
  - "destaque": fundo laranja claro com borda laranja (padrão);
  - "clara": fundo branco com borda suave, para cards que ficam em grupo
    (as situações de "Caí num golpe"), sem competir com a caixa principal.
-->
<template>
  <section
    class="caixa-destaque"
    :class="`caixa-destaque--${variante}`"
    :aria-labelledby="idTitulo"
  >
    <component
      :is="`h${nivel}`"
      :id="idTitulo"
      class="caixa-destaque__titulo"
      :class="nivel === 2 ? 'titulo-secao' : 'caixa-destaque__titulo--menor'"
    >
      <q-icon v-if="icone" :name="icone" aria-hidden="true" />
      {{ titulo }}
    </component>

    <slot />
  </section>
</template>

<script>
export default {
  name: 'CaixaDestaque',

  props: {
    // Título da caixa
    titulo: {
      type: String,
      required: true
    },

    // Ícone Material opcional ao lado do título
    icone: {
      type: String,
      default: ''
    },

    // Nível do título (2 = h2, 3 = h3), para seguir a hierarquia da página
    nivel: {
      type: Number,
      default: 2,
      validator: valor => [2, 3].includes(valor)
    },

    // "destaque" (laranja claro) ou "clara" (branca)
    variante: {
      type: String,
      default: 'destaque',
      validator: valor => ['destaque', 'clara'].includes(valor)
    }
  },

  data() {
    return {
      // id único para ligar a seção ao título (aria-labelledby)
      idTitulo: `caixa-${Math.random().toString(36).slice(2, 9)}`
    }
  }
}
</script>

<style lang="scss" scoped>
.caixa-destaque {
  padding: 1.5rem;
  border-radius: 24px;
  border: 2px solid var(--cor-laranja-forte);
  // Laranja claro: 10:1 com o texto marrom.
  background: var(--cor-laranja-claro);
}

// Branca com a borda dos cards de sinal (CardSinal)
.caixa-destaque--clara {
  border-color: var(--cor-laranja-claro);
  background: #fff;
}

.caixa-destaque__titulo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0 1rem;
}

.caixa-destaque__titulo--menor {
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.3;

  // Ícone em círculo, como nos cards de sinal
  .q-icon {
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: var(--cor-laranja-claro);
    color: var(--cor-destaque-texto);
    font-size: 28px;
  }
}
</style>
