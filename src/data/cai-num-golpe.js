/**
 * Conteúdo da página "Caí num golpe, e agora?".
 * Plano: docs/planos/08-cai-num-golpe.md
 *
 * Fontes: CERT.br, fascículo "Golpes: Caiu? Veja o que Fazer" (maio 2026),
 * e Cartilha de Apoio à Pessoa Idosa (MDHC, 2024).
 *
 * Marcação usada nos textos (interpretada pelo componente TextoRico):
 * - **negrito**
 * - [[id-do-termo|texto exibido]] → palavra com a lupa do glossário
 */
export default {
  titulo: 'Caí num golpe, e agora?',

  // Tira a culpa antes de tudo: vergonha faz a vítima esconder o golpe.
  introducao:
    'Calma. **Não é culpa sua**: golpes enganam muita gente. Agir rápido ajuda a diminuir o prejuízo.',

  // Lista numerada: a ordem segue o fascículo do CERT.br (cortar o contato,
  // falar com o banco, guardar as provas e registrar o golpe).
  passos: {
    titulo: 'Faça agora, nesta ordem',
    icone: 'checklist',
    itens: [
      {
        texto:
          '**Pare de responder** o golpista. Não mande mais dinheiro nem dados, e bloqueie o número.'
      },
      {
        texto:
          '**Ligue você para o seu banco**, pelo número do verso do cartão, e conte o que aconteceu.'
      },
      {
        texto:
          '**Guarde as provas**: não apague a conversa e tire [[print|prints]] das mensagens e dos comprovantes.'
      },
      {
        texto:
          '**Faça um [[boletim-ocorrencia|boletim de ocorrência]]**, na delegacia ou pela internet.'
      }
    ]
  },

  // Um card para cada tipo de dado que os conteúdos ensinam a proteger.
  // Os títulos não têm termos do glossário (um botão dentro do título
  // atrapalharia o leitor de tela); os termos ficam nos itens.
  situacoes: {
    titulo: 'O que você passou para o golpista?',
    texto: 'Veja o que fazer em cada caso. Pode ser mais de um.',
    cards: [
      {
        // Gerente do banco: a "taxa de liberação" paga por Pix
        icone: 'pix',
        titulo: 'Transferi dinheiro ou paguei algo',
        itens: [
          {
            texto:
              'Se foi por [[pix|Pix]], peça ao banco a devolução pelo [[med|MED]].'
          },
          {
            texto:
              '**Quanto antes você pedir**, maior a chance de receber o dinheiro de volta.'
          }
        ]
      },
      {
        // SMS da Operadora: dados do cartão na página falsa
        icone: 'credit_card',
        titulo: 'Passei os dados do cartão',
        itens: [
          { texto: 'Peça ao banco para **bloquear o cartão**.' },
          {
            texto:
              'Confira a fatura e peça ao banco para **cancelar as compras** que você não fez.'
          }
        ]
      },
      {
        // Gerente do banco: senha e código. O aviso aos contatos cobre o
        // WhatsApp clonado, que começa pelo código de verificação.
        icone: 'password',
        titulo: 'Passei senha ou código',
        itens: [
          {
            texto:
              '**Troque as senhas** na hora. Se não souber, peça ajuda a alguém de confiança.'
          },
          {
            texto:
              'Se foi o [[codigo-verificacao|código]] do WhatsApp, **avise seus contatos**: o golpista pode pedir dinheiro em seu nome.'
          }
        ]
      },
      {
        // Mensagem do INSS: documento e selfie para fazer empréstimos
        icone: 'badge',
        titulo: 'Mandei foto do documento ou do rosto',
        itens: [
          {
            texto:
              '**Avise o banco** e o [[inss|INSS]], no **135**, que mandou a foto do documento ou a [[selfie|selfie]].'
          },
          {
            texto:
              'Fique de olho em [[consignado|empréstimos]] e descontos que você não fez.'
          }
        ]
      }
    ]
  },

  acompanhamento: {
    titulo: 'Nos próximos meses, fique de olho',
    icone: 'visibility',
    texto: 'Os efeitos de um golpe podem aparecer depois.',
    itens: [
      {
        texto:
          'Confira o extrato do banco, a fatura do cartão e o pagamento da aposentadoria.'
      },
      {
        texto:
          'Peça a alguém de confiança para ver com você o [[registrato|Registrato]], do Banco Central. Ele mostra os empréstimos feitos no seu nome.'
      }
    ]
  },

  // Acrescentado à caixa "Onde pedir ajuda" só nesta página (fonte: MDHC)
  outrosContatos:
    '**Também podem ajudar:** o [[procon|Procon]], a [[defensoria-publica|Defensoria Pública]] e a delegacia da pessoa idosa, se houver na sua cidade.',

  // "Quebre o silêncio" (MDHC) + "evitar que façam mais vítimas" (CERT.br)
  fechamento:
    '**Contar o que aconteceu não é vergonha.** Isso ajuda você e evita que outras pessoas caiam no mesmo golpe.'
}
