// Catálogo editável. Atualize título, descrição, fotos, preço e links nesta lista.
// Mantenha as imagens em public/products para que não dependam de hospedagem externa.
export const products = [
  {
    id: 'kit-bolas-natal-luvinco',
    slug: 'kit-30-bolas-natal-6cm-luvinco',
    name: 'Kit com 30 bolas de Natal de 6 cm decoradas para árvore',
    category: 'Presentes',
    detail: 'Kit LuvinCo com 30 enfeites penduráveis; escolha entre oito modelos.',
    description: 'O anúncio refere-se a 1 (um) kit com 30 bolas de Natal decoradas de 6 cm, no modelo escolhido na compra.\n\nDeixe sua decoração natalina mais bonita e completa com o Kit de Bolas de Natal LuvinCo. Cada conjunto combina cores, desenhos e acabamentos variados, como superfícies brilhantes, foscas, texturizadas e com glitter, conforme o modelo selecionado. Com 6 cm de diâmetro, as bolas são ideais para decorar árvores de Natal, guirlandas, arranjos e outros espaços festivos. As diferentes combinações permitem criar desde uma decoração clássica em vermelho e dourado até composições com branco e verde.\n\nO conteúdo é de 1 kit com 30 bolas de Natal decoradas de 6 cm, no modelo selecionado.',
    image: '/products/kit-30-bolas-natal.png',
    imageAlt: 'Kit de bolas de Natal decoradas em várias cores para enfeitar a árvore',
    images: [
      { src: '/products/kit-30-bolas-natal.png', alt: 'Kit com 30 bolas de Natal decoradas; imagem ilustrativa dos modelos' },
    ],
    price: 88.90,
    oldPrice: 139.99,
    purchaseUrl: '',
    variants: {
      models: [
        'Modelo 1 · Vermelho / Dourado / Flocos',
        'Modelo 2 · Vermelho / Dourado / Espiral',
        'Modelo 3 · Vermelho / Branco / Poá',
        'Modelo 4 · Vermelho / Verde / Branco / Círculos',
        'Modelo 5 · Dourado / Branco / Estrelas',
        'Modelo 6 · Vermelho / Dourado / Flores',
        'Modelo 7 · Vermelho / Verde / Branco / Estrelas',
        'Modelo 8 · Vermelho / Verde / Branco / Zig-Zag',
      ],
    },
    specs: [
      ['Marca', 'LuvinCo'], ['Produto', 'Kit de bolas de Natal decoradas'],
      ['Diâmetro', '6 cm cada bola'], ['Dimensões informadas', '6 × 6 × 6 cm'],
      ['Quantidade', '30 enfeites por kit'], ['Cores', 'Vermelho, verde, branco e variações conforme o modelo'],
      ['Peso informado', '100 g'], ['Material', 'Plástico'], ['Forma', 'Redonda'],
      ['Pendurável', 'Sim'], ['Formato de venda', 'Pack'],
    ],
    notes: [
      'O kit contém o modelo selecionado na compra; as cores e estampas variam conforme a opção.',
      'Uso decorativo em árvores de Natal, guirlandas e arranjos natalinos.',
    ],
    tags: ['natal', 'decoracao', 'bolas', 'presentes'],
  },
  {
    id: 'kit-100-bolas-natal-kizumba',
    slug: 'kit-100-bolas-de-natal-kizumba',
    name: 'Kit 100 Bolas de Natal Foscas, com Glitter e Estrela',
    category: 'Presentes',
    detail: 'Kit decorativo com 100 bolas em diferentes tamanhos e acabamentos, acompanhado de ponteira estrela.',
    description: 'Complete a decoração da árvore com o Kit 100 Bolas de Natal Kizumba. O conjunto reúne enfeites de plástico resistente em acabamentos fosco, brilhante e com glitter, além de uma ponteira em formato de estrela com 20 cm de altura.\n\nAs bolas têm diâmetros de 3 cm, 4 cm, 6 cm e 8 cm para compor a decoração em diferentes galhos. Cada unidade acompanha cordão dourado para pendurar.\n\nConfira as fotos do anúncio para visualizar a apresentação, os tamanhos e os acabamentos do kit.',
    image: '/products/arvore-bolas-100-kit.jpg',
    imageAlt: 'Kit de bolas vermelhas de Natal com ponteira estrela e diferentes acabamentos',
    images: [
      { src: '/products/arvore-bolas-100-kit.jpg', alt: 'Kit com bolas vermelhas de Natal e ponteira estrela' },
      { src: '/products/arvore-bolas-100-tamanhos.jpg', alt: 'Bolas natalinas em tamanhos variados para compor a decoração' },
      { src: '/products/arvore-bolas-100-caixa.jpg', alt: 'Kit de bolas de Natal acondicionado em caixa transparente' },
      { src: '/products/arvore-bolas-100-acabamentos.jpg', alt: 'Bolas lisas, foscas e com glitter e ponteira de estrela' },
      { src: '/products/arvore-bolas-100-texturas.jpg', alt: 'Detalhes das texturas e acabamentos das bolas natalinas' },
    ],
    price: 79.99,
    oldPrice: null,
    purchaseUrl: '',
    specs: [
      ['Marca', 'Kizumba'], ['Modelo', 'Kit Enfeite Bolinha Natal'],
      ['Quantidade de bolas', '100 unidades'], ['Diâmetros', '3 cm, 4 cm, 6 cm e 8 cm'],
      ['Ponteira', 'Estrela com 20 cm de altura'], ['Cor', 'Vermelho'],
      ['Acabamentos', 'Fosco, brilhante e glitter'], ['Material', 'Plástico resistente'],
      ['Cordão para pendurar', 'Dourado, incluso em cada unidade'],
      ['Forma', 'Redonda e estrela'], ['É LED', 'Não'], ['É pendurável', 'Sim'],
      ['Formato de venda', 'Pack'],
    ],
    notes: [
      'Confira as imagens do anúncio para observar os tamanhos e acabamentos apresentados.',
      'Produto decorativo para uso em árvores e ambientes internos.',
    ],
    tags: ['natal', 'decoracao', 'bolas', 'presentes'],
  },
  {
    id: 'pisca-pisca-100-led',
    slug: 'pisca-pisca-natal-100-leds',
    name: 'Pisca-pisca natalino 100 LEDs',
    category: 'Iluminação Natalina',
    detail: 'Cordão de luzes com 8 funções e opções de cor.',
    description: 'Pisca-pisca de Natal com 100 lâmpadas LED e 8 funções ajustáveis. Fio transparente e opções de cor: branco quente, branco-frio e colorido. Comprimento informado: 11 metros. Voltagem: 110 V.\n\nTodos os piscas são testados antes do envio para que o comprador tenha o conforto de receber o produto em pleno funcionamento.\n\nProduto com disponibilidade imediata em nosso estoque. Após a confirmação da compra, o produto seguirá via Mercado Envios.',
    image: '/products/pisca-colorido.png',
    imageAlt: 'Pisca-pisca natalino com LEDs coloridos',
    images: [
      { src: '/products/pisca-colorido.png', alt: 'Pisca-pisca natalino com LEDs coloridos' },
      { src: '/products/pisca-na-arvore.png', alt: 'Pisca-pisca colorido decorando uma árvore de Natal' },
      { src: '/products/pisca-branco-frio.png', alt: 'Pisca-pisca com luz branca fria' },
      { src: '/products/pisca-branco-quente.png', alt: 'Pisca-pisca com luz branca quente' },
    ],
    price: 24.99,
    oldPrice: null,
    purchaseUrl: '',
    variants: {
      colors: ['Branco Quente', 'Branco-frio', 'Colorido'],
      voltage: '110 V',
    },
    specs: [
      ['Lâmpadas LED', '100'], ['Funções', '8 ajustáveis'], ['Comprimento', '11 m'],
      ['Cor do fio', 'Transparente'], ['Potência', '8 W'], ['Voltagem', '110 V'],
      ['Resistência à água', 'Informada pelo vendedor'], ['Uso externo', 'Não recomendado'],
      ['Composição', '20% metal e 80% plástico'], ['Quantidade', '1 peça'], ['Origem', 'Importado'],
      ['Garantia do vendedor', '30 dias'],
    ],
    notes: [
      'Não permitir o manuseio por crianças.',
      'Apesar de o vendedor informar resistência à água, a descrição também não recomenda uso em ambiente externo. Siga as instruções do fabricante e proteja a conexão elétrica.',
      'O vendedor informa teste do produto antes do envio e despacho via Mercado Envios após a confirmação da compra.',
    ],
    tags: ['natal', 'iluminacao', 'presentes'],
  },
  {
    id: 'arvore-natal-210',
    slug: 'arvore-de-natal-210-metros',
    name: 'Árvore de Natal 2,10 metros com 1.000 galhos',
    category: 'Árvores de Natal',
    detail: 'Árvore verde com estrutura de metal e espaço para seus enfeites.',
    description: 'A Árvore de Natal de 2,10 metros com 1000 galhos é perfeita para quem deseja uma decoração imponente e cheia de encanto. Com altura ideal para se destacar em salas amplas, lojas ou escritórios, ela combina presença marcante com praticidade na montagem. Seus 1000 galhos bem distribuídos proporcionam um visual cheio e natural, garantindo espaço suficiente para enfeites, luzes e laços que deixam a decoração ainda mais especial. Uma escolha versátil e elegante para transformar qualquer ambiente em um cenário natalino acolhedor e inesquecível.',
    image: '/products/img.arvore1-cutout.png',
    imageAlt: 'Árvore de Natal verde com base metálica',
    images: [
      { src: '/products/img.arvore1.png', alt: 'Árvore de Natal verde com base metálica' },
      { src: '/products/img.arvore3.png', alt: 'Detalhes dos galhos de PVC e da haste metálica' },
      { src: '/products/img.arvore4.png', alt: 'Árvore decorada em sala; enfeites não inclusos' },
    ],
    price: 359.99,
    oldPrice: 559.99,
    purchaseUrl: '',
    specs: [
      ['Marca', 'DEKASA'], ['Material', 'Plástico e ferro'], ['Cor', 'Verde'],
      ['Quantidade de galhos', '1.000 galhos'], ['Comprimento total', '210 cm'],
    ],
    care: [
      'Guardar em local seco e arejado após o uso, protegida da umidade.',
      'Evitar exposição direta ao sol por longos períodos para não desbotar a cor.',
      'Limpar os galhos com pano seco ou levemente úmido, sem produtos químicos agressivos.',
      'Montar e desmontar com cuidado para não danificar os encaixes e a estrutura.',
      'Manter longe de fontes de calor intenso, como lareiras e aquecedores.',
      'Guardar desmontada em caixa ou embalagem adequada para aumentar sua durabilidade.',
    ],
    included: ['1 Árvore de Natal de 2,10 metros'],
    tags: ['natal', 'decoracao'],
  },
  {
    id: 'arvore-natal-luxo-300',
    slug: 'arvore-de-natal-pinheiro-luxo-300cm-2700-galhos',
    name: 'Árvore de Natal Pinheiro Luxo Gigante 300 cm · 2.700 galhos Premium',
    category: 'Árvores de Natal',
    detail: 'Árvore canadense verde de 3 m, supercheia, com base metálica reforçada.',
    description: 'Árvore de Natal Canadense Verde 3,00 m Supercheia com 2.700 Galhos\n\nTransforme o seu Natal em um verdadeiro espetáculo! Imagine receber familiares e amigos em um ambiente decorado com uma árvore imponente de 3,00 m e 2.700 galhos bem cheios, trazendo sofisticação, brilho e aquele ar natalino mágico que todos amam. Com montagem prática, estrutura resistente e aparência natural, ela é o toque especial que faltava para tornar sua casa ou loja ainda mais encantadora nesta época do ano.\n\nCaracterísticas:\nAltura: 3,00 m\nQuantidade de galhos: 2.700 unidades\nCor: Verde tradicional\nDiâmetro da base: 95 cm\nLargura inferior: 1,70 m\nComposição dos galhos: PVC e feltro de alta qualidade\nEstrutura: pé metálico reforçado\n\nDiferenciais:\nCheia e volumosa: aparência natural com ótimo caimento.\nFácil de montar: acompanha folheto com instruções por cores.\nResistente e durável: pés de metal que garantem firmeza.\nMaleável: ajuste os ramos como preferir, reta ou levemente inclinada.\n\nIndicações de uso:\nDecoração residencial\nAmbientes corporativos\nLojas, shoppings e escritórios',
    image: '/products/arvore-luxo-3m.png',
    imageAlt: 'Árvore de Natal canadense verde de 3 metros com base metálica',
    images: [
      { src: '/products/arvore-luxo-3m.png', alt: 'Árvore de Natal canadense de 3 metros e 2.700 galhos' },
      { src: '/products/arvore-luxo-3m-detalhes-2700-galhos.png', alt: 'Detalhes dos 2.700 galhos e altura de 3 metros' },
      { src: '/products/arvore-luxo-3m-montagem.png', alt: 'Instruções ilustradas de montagem; enfeites não inclusos' },
      { src: '/products/arvore-luxo-3m-base-metalica.png', alt: 'Detalhe da base metálica reforçada; enfeites não inclusos' },
      { src: '/products/arvore-luxo-3m-textura.png', alt: 'Detalhes da textura e montagem da árvore de Natal' },
    ],
    price: 919.80,
    oldPrice: 1299.99,
    purchaseUrl: '',
    specs: [
      ['Tipo de folhagem', 'Folhosa'], ['Altura', '300 cm (3,00 m)'],
      ['Quantidade de ramos', '2.700'], ['Largura inferior', '170 cm'],
      ['Diâmetro da base', '95 cm'], ['Materiais', 'Feltro, metal e plástico'],
      ['Material dos galhos', 'PVC e feltro'], ['Base', 'Metal reforçado'],
      ['Cor', 'Verde tradicional'],
    ],
    notes: [
      'Enfeites, bolas, laços e luzes decorativas não estão inclusos.',
      'Ajuste os ramos durante a montagem para dar forma e volume à árvore.',
    ],
    tags: ['natal', 'decoracao', 'arvores', 'presentes'],
  },
  {
    id: 'cesta-natal-14-vida',
    slug: 'cesta-de-natal-14-itens-vida',
    name: 'Cesta de Natal 14 Itens Vida | Kit Natalino Presente',
    category: 'Cestas de Natal',
    detail: 'Uma cesta para presentear pessoas queridas, equipes e colaboradores.',
    description: 'Celebre o Natal com uma cesta especial, ideal para presentear quem você mais ama ou surpreender sua equipe e seus colaboradores. Uma opção prática e cheia de significado para tornar essa época ainda mais especial!\n\nBenefícios exclusivos para você!\nSua experiência de Natal fica ainda mais especial! Ao adquirir nossa cesta, você terá acesso a benefícios exclusivos por meio de um QR Code localizado na lateral da caixa.\n\nComo acessar? Basta escanear o QR Code com a câmera do seu celular para consultar mais informações e descobrir os benefícios disponíveis.',
    image: '/products/img.kit1.png',
    imageAlt: 'Cesta de Natal com alimentos, panettone e bebida',
    images: [
      { src: '/products/img.kit1.png', alt: 'Cesta de Natal com alimentos, panettone e bebida' },
      { src: '/products/img.kit2.png', alt: 'Imagem de composição dos itens da cesta' },
    ],
    price: 129.99,
    oldPrice: 199.99,
    purchaseUrl: '',
    composition: [
      '1 Amendoim Japonês 30g - Fritz',
      '1 Azeitona Verde com Caroço Sachê 80g - Campo Belo',
      '1 Bala de Goma 18g - Docile',
      '1 Bombom Wafer Recheado de Avelã 16,5g - Dadinho',
      '1 Caixa de Papelão Natal 2026 MPP - Sou Cestas',
      '1 Farofa de Mandioca Temperada Tradicional 150g - Yka',
      '1 Filme Plástico de Proteção Bag 20g - Marca Própria',
      '1 Filtrado Branco Vidro 660ml - Armand',
      '1 Macarrão Parafuso de Sêmola Tricolor 200g - Da Roz',
      '1 Maionese Tradicional Sachê 200g - Petitosa',
      '1 Ovinhos de Amendoim 30g - Fritz',
      '1 Panettone com Frutas Flow Pack 300g - Santa Edwiges',
      '1 Pão de Mel Glaceado 80g - Girassol',
      '1 Pipoca Doce 12g - Emília',
      '1 Refresco em Pó de Laranja 25g - Gostozzo',
      '1 Torrone com Amendoim 20g - Santo Antônio',
    ],
    notes: [
      'A descrição informa 14 itens, e a lista enviada contém 16 linhas, incluindo caixa e filme plástico de proteção. Confirme se são 14 itens da cesta mais 2 materiais de embalagem antes de publicar o anúncio.',
      'Validade informada: de 3 a 4 meses, conforme o produto.',
      'Entrega informada: Mercado Livre Full. Consulte o prazo estimado para sua região no anúncio de compra.',
      'Contém bebida alcoólica. Venda e consumo proibidos para menores de 18 anos. Beba com moderação.',
      'Garantia do vendedor: 30 dias.',
    ],
    tags: ['natal', 'cestas', 'presentes'],
  },
  {
    id: 'air-fryer-wap-barbecue-ab1030',
    slug: 'fritadeira-air-fryer-wap-barbecue-ab1030-127v',
    name: 'Fritadeira Air Fryer 8 em 1 WAP Barbecue Digital AB1030 127 V',
    category: 'Eletrodomésticos',
    detail: 'Air fryer digital de 6,6 L com oito funções, temperatura ajustável e acessórios antiaderentes.',
    description: 'Prepare receitas variadas com a Fritadeira Air Fryer WAP Barbecue Digital AB1030. O aparelho reúne funções para assar, desidratar, usar como forno, fritar, gratinar e preparar pizza, com temperatura ajustável de 50 °C a 230 °C. Conta com painel digital, superfície antiaderente e capacidade de 6,6 L.\n\nAcompanha cesto e grelha antiaderentes. Produto na voltagem 127 V; confira a compatibilidade elétrica antes da compra.',
    image: '/products/air-fryer-wap-barbecue-1.png',
    imageAlt: 'Fritadeira WAP Barbecue Digital aberta com alimentos na grelha',
    images: [
      { src: '/products/air-fryer-wap-barbecue-1.png', alt: 'Fritadeira WAP Barbecue Digital aberta com alimentos na grelha' },
      { src: '/products/air-fryer-wap-barbecue-2.png', alt: 'Vista frontal da fritadeira WAP Barbecue Heat' },
      { src: '/products/air-fryer-wap-barbecue-3.png', alt: 'Detalhe das grelhas e da temperatura de até 230 graus Celsius' },
      { src: '/products/air-fryer-wap-barbecue-4.png', alt: 'Painel digital e exemplos das funções da fritadeira' },
      { src: '/products/air-fryer-wap-barbecue-5.png', alt: 'Acessório retangular antiaderente da fritadeira WAP' },
    ],
    price: 569.90,
    oldPrice: 989.90,
    purchaseUrl: 'https://www.mercadolivre.com.br/fritadeira-air-fryer-8-em-1-wap-barbecue-digital-ab1030-127v/up/MLBU5834414554',
    specs: [
      ['Marca', 'WAP'], ['Linha', 'Barbecue'], ['Modelo', 'Barbecue Heat WC AB1030'],
      ['Modelo alfanumérico', 'FW012050'], ['Cor', 'Preto'], ['Voltagem', '127 V'],
      ['Capacidade', '6,6 L'], ['Potência', '1,7 kW'], ['Funções', 'Assar, desidratar, forno, fritar, gratinar e pizza'],
      ['Controle de temperatura', 'Sim; de 50 °C a 230 °C'], ['Tipo de controle', 'Botões; painel digital'],
      ['Altura', '25,8 cm'], ['Largura', '39,6 cm'], ['Comprimento', '39,9 cm'], ['Peso', '6,8 kg'],
      ['Quantidade de cestos', '1'], ['Janela transparente', 'Não'], ['Superfície antiaderente', 'Sim'],
      ['Acessórios incluídos', 'Cesto antiaderente e grelha antiaderente'],
    ],
    notes: ['O anúncio indicado é para o modelo 127 V. Confirme a voltagem e o preço atual diretamente na página de compra.'],
    tags: ['eletrodomesticos', 'air-fryer', 'wap', 'presentes'],
  },
  {
    id: 'cooktop-atlas-agile-up-4-bocas',
    slug: 'cooktop-4-bocas-atlas-agile-up-bivolt',
    name: 'Cooktop 4 bocas Atlas Agile Up com mesa de vidro e Mega Chama',
    category: 'Eletrodomésticos',
    detail: 'Cooktop a gás de embutir, com mesa de vidro temperado, acendimento automático e quatro queimadores.',
    description: 'O Cooktop Atlas Agile Up combina mesa de vidro temperado preto, quatro bocas e queimadores Mega Chama para preparar diferentes receitas. O acendimento é automático e o controle é feito por manípulos. Modelo bivolt, para instalação de embutir.\n\nO produto é alimentado a gás multigás e pode ser convertido para gás natural, conforme as condições e orientações do fabricante. Confira as medidas do nicho e a instalação com um profissional antes da compra.',
    image: '/products/cooktop-atlas-agile-up-1.png',
    imageAlt: 'Cooktop Atlas Agile Up preto com quatro queimadores e mesa de vidro',
    images: [
      { src: '/products/cooktop-atlas-agile-up-1.png', alt: 'Cooktop Atlas Agile Up preto com quatro queimadores e mesa de vidro' },
      { src: '/products/cooktop-atlas-agile-up-2.png', alt: 'Cooktop Atlas Agile Up instalado em uma bancada de cozinha' },
      { src: '/products/cooktop-atlas-agile-up-3.png', alt: 'Diagrama das medidas do nicho para instalação do cooktop' },
      { src: '/products/cooktop-atlas-agile-up-4.png', alt: 'Imagem promocional com recursos e características do cooktop Atlas Agile Up' },
    ],
    price: 310.99,
    oldPrice: 449.89,
    purchaseUrl: 'https://www.mercadolivre.com.br/cooktop-4-bocas-atlas-agile-up-mesa-vidro-mega-chama-bivolt/p/MLB46671029',
    specs: [
      ['Marca', 'Atlas'], ['Modelo', 'Agile Up'], ['Cor', 'Preto'], ['Voltagem', 'Bivolt'],
      ['Quantidade de bocas', '4'], ['Tipo de alimentação', 'Gás multigás'], ['Tipo de montagem', 'De embutir'],
      ['Superfície', 'Vidro temperado'], ['Tipo de controle', 'Manípulos'], ['Tipo de ignição', 'Automático'],
      ['Potência total', '9,3 kW'], ['Níveis de potência informados', '9.302 kW'],
      ['Válvulas de segurança', 'Sim'], ['Conversível para gás natural', 'Sim'],
      ['Conversível para gás engarrafado', 'Não'], ['Eficiência energética', 'A'], ['Material das trempes', 'Aço'],
      ['Largura', '56 cm'], ['Profundidade', '43 cm'], ['Altura', '10,5 cm'], ['Peso', '6,06 kg'],
      ['Dimensões do nicho', '51 × 20 × 34,5 cm'],
    ],
    tags: ['eletrodomesticos', 'cooktop', 'atlas', 'presentes'],
  },
  {
    id: 'aspirador-wap-gtw10',
    slug: 'aspirador-po-agua-wap-gtw10-1400w',
    name: 'Aspirador de Pó e Água WAP GTW 10 1400 W com Bocal de Sopro',
    category: 'Eletrodomésticos',
    detail: 'Aspirador de 10 L para pó e líquidos, com função soprador e acessórios inclusos.',
    description: 'O aspirador WAP GTW 10 combina praticidade e versatilidade para a limpeza do dia a dia. Funciona com saco permanente de tecido, possui mangueira de 1,5 m e cabo elétrico de 2 m, além de rodízios para facilitar o transporte. Também aspira líquidos e conta com bocal de sopro para alcançar áreas de difícil acesso.\n\nInclui acessórios para diferentes tarefas de limpeza. Selecione a voltagem desejada antes de adicionar ao carrinho e confirme a disponibilidade no anúncio de compra.',
    image: '/products/aspirador-wap-gtw10-kit.png',
    imageAlt: 'Aspirador WAP GTW 10 amarelo e preto acompanhado dos acessórios',
    images: [
      { src: '/products/aspirador-wap-gtw10-kit.png', alt: 'Aspirador WAP GTW 10 amarelo e preto acompanhado dos acessórios' },
      { src: '/products/aspirador-wap-gtw10-uso-interno.png', alt: 'Aspirador WAP GTW 10 em uso na limpeza de um ambiente interno' },
      { src: '/products/aspirador-wap-gtw10-uso-externo.png', alt: 'Aspirador WAP GTW 10 em uso em uma área externa' },
      { src: '/products/aspirador-wap-gtw10-detalhe.png', alt: 'Detalhe do bocal de sopro do aspirador WAP GTW 10' },
      { src: '/products/aspirador-wap-gtw10-traseira.png', alt: 'Vista traseira do aspirador WAP GTW 10 e seus acessórios' },
    ],
    price: 249.90,
    oldPrice: 320.90,
    purchaseUrl: '',
    variants: { voltageOptions: ['127/220 V', '127 V', '220 V'] },
    specs: [
      ['Marca', 'WAP'], ['Linha', 'GTW'], ['Modelo', 'GTW 10'], ['Modelo alfanumérico', 'FW005705'],
      ['Capacidade', '10 L'], ['Cor', 'Cinza/amarelo e preto'], ['Potência', '1.400 W'],
      ['Alimentação', 'Corrente elétrica'], ['Voltagem', '127/220 V, 127 V ou 220 V; selecione a opção disponível no anúncio'],
      ['Aspira líquidos', 'Sim'], ['Função adicional', 'Soprador'], ['Tipo de coletor', 'Saco permanente de tecido'],
      ['Comprimento da mangueira', '1,5 m'], ['Comprimento do cabo', '2 m'], ['Peso', '3 kg'],
      ['Dimensões (C × L × A)', '28 × 28 × 38 cm'], ['Nível de ruído', '92 dBA'],
      ['Acessórios', 'Bico, bico de canto, mangueira e extensor'],
    ],
    notes: [
      'A duração e o tempo de recarga da bateria não se aplicam: este modelo funciona conectado à rede elétrica.',
      'Confira a voltagem escolhida e as condições atualizadas diretamente no anúncio antes de finalizar a compra.',
    ],
    tags: ['eletrodomesticos', 'aspirador', 'wap', 'presentes'],
  },
  {
    id: 'robo-aspirador-wap-w90',
    slug: 'robo-aspirador-wap-w90-varre-aspira-passa-pano',
    name: 'Robô Aspirador WAP Robot W90 30 W: Varre, Aspira e Passa Pano',
    category: 'Eletrodomésticos',
    detail: 'Robô 3 em 1 com reservatórios para pó e água, filtro HEPA e sensor antiqueda.',
    description: 'O robô aspirador WAP W90 varre, aspira e passa pano para ajudar na limpeza diária. Tem três modos de limpeza (aleatória, cantos e espiral), sensor antiqueda e filtro HEPA. É indicado para pisos e tapetes e também auxilia na remoção de pelos de animais.\n\nSelecione a cor e a voltagem do carregador antes de adicionar ao carrinho. O carregador informado é bivolt; confirme a opção desejada e a disponibilidade no anúncio de compra.',
    image: '/products/robo-wap-w90-preto-frente.png',
    imageAlt: 'Robô aspirador WAP W90 na cor preta, visto de cima',
    images: [
      { src: '/products/robo-wap-w90-preto-frente.png', alt: 'Robô aspirador WAP W90 preto, vista superior' },
      { src: '/products/robo-wap-w90-preto-angulo.png', alt: 'Robô aspirador WAP W90 preto, vista em ângulo' },
      { src: '/products/robo-wap-w90-preto-acessorios.png', alt: 'Robô aspirador WAP W90 preto e acessórios inclusos' },
      { src: '/products/robo-wap-w90-preto-piso.png', alt: 'Robô aspirador WAP W90 preto em uso no piso' },
      { src: '/products/robo-wap-w90-modos-branco.png', alt: 'Ilustração dos modos de limpeza do robô WAP W90, compartilhada entre as cores' },
      { src: '/products/robo-wap-w90-branco-frente.png', alt: 'Robô aspirador WAP W90 na cor branca, visto de cima' },
      { src: '/products/robo-wap-w90-branco-varredura.png', alt: 'Robô aspirador WAP W90 branco recolhendo sujeira' },
      { src: '/products/robo-wap-w90-branco-pisos.png', alt: 'Robô aspirador WAP W90 branco em diferentes tipos de piso' },
      { src: '/products/robo-wap-w90-branco-autonomia.png', alt: 'Robô aspirador WAP W90 branco em uso com indicação de autonomia' },
      { src: '/products/robo-wap-w90-branco-acessorios.png', alt: 'Robô aspirador WAP W90 branco e acessórios inclusos' },
    ],
    price: 316.99,
    oldPrice: 524.14,
    purchaseUrl: '',
    variants: {
      colors: ['Preto', 'Branco'],
      colorLabel: 'Cor',
      colorPrices: { Preto: 316.99, Branco: 349.90 },
      voltageOptions: ['127 V', '220 V'],
      colorImages: {
        Preto: [
          { src: '/products/robo-wap-w90-preto-frente.png', alt: 'Robô aspirador WAP W90 preto, vista superior' },
          { src: '/products/robo-wap-w90-preto-angulo.png', alt: 'Robô aspirador WAP W90 preto, vista em ângulo' },
          { src: '/products/robo-wap-w90-preto-acessorios.png', alt: 'Robô aspirador WAP W90 preto e acessórios inclusos' },
          { src: '/products/robo-wap-w90-preto-piso.png', alt: 'Robô aspirador WAP W90 preto em uso no piso' },
          { src: '/products/robo-wap-w90-modos-branco.png', alt: 'Ilustração dos modos de limpeza do robô WAP W90, compartilhada entre as cores' },
        ],
        Branco: [
          { src: '/products/robo-wap-w90-branco-frente.png', alt: 'Robô aspirador WAP W90 branco, vista superior' },
          { src: '/products/robo-wap-w90-branco-varredura.png', alt: 'Robô aspirador WAP W90 branco recolhendo sujeira' },
          { src: '/products/robo-wap-w90-branco-pisos.png', alt: 'Robô aspirador WAP W90 branco em diferentes tipos de piso' },
          { src: '/products/robo-wap-w90-branco-autonomia.png', alt: 'Robô aspirador WAP W90 branco em uso com indicação de autonomia' },
          { src: '/products/robo-wap-w90-branco-acessorios.png', alt: 'Robô aspirador WAP W90 branco e acessórios inclusos' },
          { src: '/products/robo-wap-w90-modos-branco.png', alt: 'Ilustração dos modos de limpeza do robô WAP W90, compartilhada entre as cores' },
        ],
      },
    },
    specs: [
      ['Marca', 'WAP'], ['Linha', 'Robot'], ['Modelo', 'W90'], ['Modelo alfanumérico', 'FW009026'],
      ['Cores', 'Preto ou branco'], ['Voltagem do carregador', 'Bivolt; selecione 127 V ou 220 V'],
      ['Tipo de alimentação', 'Bateria'], ['Potência', '30 W'], ['Tensão da bateria', '3,6 V'],
      ['Capacidade da bateria', '2,6 Ah'], ['Autonomia informada', '84 a 100 min (os dados fornecidos divergem)'],
      ['Tempo de carregamento', '4 h'], ['Reservatório de pó', '250 mL'], ['Reservatório de líquidos', '250 mL'],
      ['Modos de limpeza', 'Aleatória, cantos e espiral'], ['Funções', 'Varre, aspira e passa pano'],
      ['Adequado para tapetes', 'Sim'], ['Adequado para pelos de animais', 'Sim'], ['Filtro HEPA', 'Sim'],
      ['Sensor antiqueda', 'Sim'], ['Sensor de obstáculos', 'Não'], ['Wi-Fi', 'Não'],
      ['Área máxima informada', '120 m²'], ['Nível de ruído', '72 dB'],
      ['Acessórios', 'Mop em microfibra, carregador bivolt, filtro de tecido lavável e escova giratória'],
      ['Altura', '8 cm'], ['Largura', '28,5 cm'], ['Comprimento', '27 cm'], ['Peso', '1,2 kg'],
      ['Eficiência energética informada', 'A'],
    ],
    notes: [
      'A ficha recebida informa autonomia de 84 minutos em um trecho e 100 minutos em outro; confirme esse dado com o fabricante.',
      'A imagem promocional compartilhada sobre modos de limpeza mostra a versão branca e é usada nas galerias das duas cores.',
      'As opções 127 V e 220 V representam a tensão desejada do carregador bivolt, conforme solicitado.',
    ],
    tags: ['eletrodomesticos', 'robo-aspirador', 'wap', 'presentes'],
  },
  {
    id: 'controle-sony-dualsense-branco-ps5',
    slug: 'controle-sem-fio-sony-dualsense-ps5-branco-cfi-zct1w',
    name: 'Controle sem fio Sony DualSense para PlayStation 5 Branco CFI-ZCT1W',
    category: 'Presentes',
    detail: 'Controle com resposta tátil, gatilhos adaptáveis, microfone e conexão Bluetooth ou USB-C.',
    description: 'Sinta as ações do jogo com a resposta tátil e os gatilhos adaptáveis do controle sem fio DualSense para PlayStation 5. O controle também conta com microfone e alto-falante integrados, botão Criar para capturar e transmitir momentos de jogo e entrada para fone de ouvido de 3,5 mm.\n\nConecte-se ao PS5 por Bluetooth ou cabo USB-C. Também pode ser usado em PC e Mac compatíveis. Recursos como resposta tátil, gatilhos adaptáveis e alto-falante dependem do suporte do jogo ou dispositivo.',
    image: '/products/dualsense-branco-frente.png',
    imageAlt: 'Controle Sony PlayStation DualSense branco para PS5 visto de frente',
    images: [
      { src: '/products/dualsense-branco-caixa-frente.png', alt: 'Controle sem fio DualSense branco e sua embalagem' },
      { src: '/products/dualsense-branco-caixa-real.png', alt: 'Embalagem do controle DualSense branco fotografada em ambiente doméstico' },
      { src: '/products/dualsense-branco-frente.png', alt: 'Controle DualSense branco visto de frente' },
      { src: '/products/dualsense-branco-gatilhos.png', alt: 'Parte traseira do controle DualSense com destaque para os gatilhos adaptáveis' },
      { src: '/products/dualsense-branco-haptico.png', alt: 'Detalhe da resposta tátil do controle DualSense' },
      { src: '/products/dualsense-branco-traseira.png', alt: 'Vista traseira do controle Sony DualSense branco' },
    ],
    price: 399.99,
    oldPrice: 519.90,
    purchaseUrl: '',
    specs: [
      ['Fabricante', 'Sony'], ['Marca', 'PlayStation'], ['Modelo', 'DualSense'],
      ['Modelo detalhado', 'CFI-ZCT1W'], ['Modelo alfanumérico', 'CFI-ZCT1W'], ['Cor', 'Branco'],
      ['Compatibilidade principal', 'PlayStation 5'], ['Conexão sem fio', 'Sim, Bluetooth'],
      ['Conexão com fio', 'USB-C'], ['Entrada para fone', 'P2 de 3,5 mm'],
      ['Resposta tátil', 'Sim'], ['Gatilhos adaptáveis', 'Sim'], ['Vibração', 'Sim'],
      ['Sensor de movimento', 'Sim'], ['Touchpad', 'Sim'], ['Barra de luz', 'Sim'],
      ['Microfone integrado', 'Sim'], ['Alto-falante integrado', 'Sim'], ['Botão Criar/compartilhar', 'Sim'],
      ['Alimentação', 'Bateria recarregável; tensão informada 3,7 V'], ['Pilhas inclusas', 'Não'],
      ['Dimensões (C × L × A)', '16 × 10,6 × 6,6 cm'], ['Homologação Anatel', '83162006223'],
      ['Sistemas informados', 'Android 12, iOS 14.5 e macOS Big Sur 11.3'],
    ],
    notes: [
      'A compatibilidade de recursos e sistemas pode variar conforme o dispositivo, jogo, sistema operacional e configuração; confira os requisitos atuais do fabricante.',
      'O produto anunciado é o controle branco modelo CFI-ZCT1W. Não foram informadas pilhas ou bateria removível inclusas.',
    ],
    tags: ['games', 'playstation', 'ps5', 'dualsense', 'presentes'],
  },
  {
    id: 'controle-nintendo-switch-2-pro',
    slug: 'controle-nintendo-switch-2-pro-sem-fio-bluetooth',
    name: 'Controle Nintendo Switch 2 Pro Sem Fio Bluetooth com Vibração',
    category: 'Presentes',
    detail: 'Controle sem fio com Bluetooth, vibração e design ergonômico para Nintendo Switch 2.',
    description: 'Controle Nintendo Switch 2 Pro sem fio com conexão Bluetooth, vibração e sensor de movimento. O design ergonômico foi feito para sessões de jogo confortáveis.\n\nO controle possui bateria interna recarregável com autonomia aproximada de 40 horas, entrada P2 de 3,5 mm para fone e conector USB-C. Acompanha carregador e cabo de 1,5 m. Compatível com Nintendo Switch 2.',
    image: '/products/controle-nintendo-switch-2-pro-frente.png',
    imageAlt: 'Controle sem fio Nintendo Switch 2 Pro preto visto de frente',
    images: [
      { src: '/products/controle-nintendo-switch-2-pro-caixa.png', alt: 'Embalagem do controle Nintendo Switch 2 Pro' },
      { src: '/products/controle-nintendo-switch-2-pro-traseira.png', alt: 'Vista traseira do controle Nintendo Switch 2 Pro' },
      { src: '/products/controle-nintendo-switch-2-pro-frente.png', alt: 'Vista frontal do controle Nintendo Switch 2 Pro' },
      { src: '/products/controle-nintendo-switch-2-pro-uso.png', alt: 'Controle Nintendo Switch 2 Pro em uso' },
    ],
    price: 979.15,
    oldPrice: 1199.99,
    purchaseUrl: '',
    specs: [
      ['Fabricante', 'Nintendo'], ['Marca', 'Nintendo'], ['Modelo', 'Pro Controller 2'],
      ['Modelo alfanumérico', 'BEE-A-FSSKA'], ['Cor', 'Preto'],
      ['Compatibilidade', 'Nintendo Switch 2'], ['Conexão sem fio', 'Sim'],
      ['Bluetooth', 'Sim'], ['Vibração', 'Sim'], ['Sensor de movimento', 'Sim'],
      ['Bateria', 'Interna, 1.300 mAh; autonomia informada de aproximadamente 40 horas'],
      ['Entrada', 'P2 de 3,5 mm'], ['Saída', 'USB-C'], ['Comprimento do cabo', '1,5 m'],
      ['Acessórios incluídos', 'Carregador'], ['Pilhas inclusas', 'Não'],
      ['Dimensões informadas (C × L × A)', '6,47 × 12,29 × 19,68 cm'],
      ['Touchpad', 'Não'], ['Alto-falante', 'Não'], ['Botão compartilhar', 'Sim'],
      ['Design ergonômico', 'Sim'],
    ],
    notes: [
      'Preço informado: R$ 979,15; preço anterior informado: R$ 1.199,99. Confirme preço, disponibilidade e condições no anúncio antes de comprar.',
      'A embalagem de presente (+ R$ 15,00) está disponível como opção para a categoria Presentes.',
      'Não foi fornecido link de compra real; o botão adiciona o item ao carrinho demonstrativo.',
    ],
    tags: ['games', 'nintendo', 'switch-2', 'presentes'],
  },
  {
    id: 'gta-vi-ps5-fisico',
    slug: 'grand-theft-auto-vi-ps5-code-in-box',
    name: 'Grand Theft Auto VI para PlayStation 5 · Code in Box',
    category: 'Presentes',
    detail: 'Jogo de PS5 anunciado como físico (Code in Box); confira no anúncio se a caixa contém disco ou código.',
    description: 'Grand Theft Auto VI para PlayStation 5.\n\nO anúncio recebido descreve o produto como formato físico e Code in Box. Como essas expressões podem indicar conteúdos diferentes, confirme com o vendedor se a embalagem contém disco ou apenas um código de ativação antes da compra.\n\nModo de jogo informado: online/offline. Consulte região, idiomas e requisitos do produto no anúncio.',
    image: '/products/gta-vi-ps5-capa.png',
    imageAlt: 'Capa do jogo Grand Theft Auto VI para PlayStation 5',
    images: [
      { src: '/products/gta-vi-ps5-capa.png', alt: 'Capa frontal de Grand Theft Auto VI para PS5' },
      { src: '/products/gta-vi-ps5-caixa.png', alt: 'Caixa de Grand Theft Auto VI para PlayStation 5' },
      { src: '/products/gta-vi-ps5-lateral.png', alt: 'Lateral da caixa do jogo Grand Theft Auto VI para PS5' },
      { src: '/products/gta-vi-ps5-verso.png', alt: 'Verso da caixa de Grand Theft Auto VI para PS5' },
    ],
    price: 379.89,
    oldPrice: null,
    purchaseUrl: '',
    specs: [
      ['Plataforma', 'Sony PlayStation 5'], ['Formato informado', 'Físico · Code in Box (confirme o conteúdo da caixa)'],
      ['Região informada', 'Estados Unidos da América'], ['Modo de jogo informado', 'Online / Offline'],
      ['Multijogador', 'Não (conforme a ficha enviada)'], ['Jogadores offline', 'Até 1'],
      ['Jogadores online', 'Até 32 (conforme a ficha enviada)'], ['Chat de voz', 'Não'],
      ['Periférico adicional', 'Não requerido'], ['Áudio', 'Inglês'],
      ['Legendas', 'Espanhol, francês e inglês'], ['Idiomas da tela', 'Espanhol, francês e inglês'],
    ],
    notes: [
      'A ficha informa simultaneamente “não multijogador” e até 32 jogadores online; confirme esse dado com o vendedor.',
      'Formato físico e Code in Box podem ser descrições incompatíveis. Confirme se há disco ou código de ativação e a região de resgate antes de comprar.',
      'Preço informado: R$ 379,89. Não foi fornecido link de compra; o botão adiciona o item ao carrinho demonstrativo.',
    ],
    tags: ['games', 'playstation', 'ps5', 'gta-vi', 'presentes'],
  },
  {
    id: 'jbl-flip-7',
    slug: 'caixa-de-som-bluetooth-jbl-flip-7',
    name: 'Caixa de Som Bluetooth JBL Flip 7 com AI Sound Boost',
    category: 'Presentes',
    detail: 'JBL Pro Sound, AI Sound Boost, até 16 horas de reprodução e proteção IP68.',
    description: 'A JBL Flip 7 combina JBL Pro Sound e AI Sound Boost para graves potentes e agudos nítidos, reduzindo distorções. A autonomia informada é de até 16 horas: 14 horas com uma carga e mais 2 horas com JBL Playtime Boost.\n\nA classificação IP68 protege contra água e poeira, e a caixa foi descrita como resistente a quedas de até 1 metro. Com Auracast, é possível conectar duas Flip 7 para som estéreo ou várias caixas JBL compatíveis. Acompanha alça e mosquetão PushLock. Reprodução e conexão via USB-C.',
    image: '/products/jbl-flip-7-preto-frente.png',
    imageAlt: 'Caixa de som JBL Flip 7 preta',
    images: [
      { src: '/products/jbl-flip-7-preto-frente.png', alt: 'Caixa JBL Flip 7 preta vista de frente' },
      { src: '/products/jbl-flip-7-preto-ai-sound-boost.png', alt: 'JBL Flip 7 com destaque para AI Sound Boost' },
      { src: '/products/jbl-flip-7-preto-ip68.png', alt: 'Detalhe da proteção IP68 da caixa JBL Flip 7' },
      { src: '/products/jbl-flip-7-pushlock.png', alt: 'JBL Flip 7 com alça e mosquetão PushLock' },
    ],
    price: 525.51,
    oldPrice: 687.99,
    purchaseUrl: '',
    variants: {
      colors: ['Preto', 'Branco', 'Roxo', 'Camuflada · Squad'],
      colorLabel: 'Cor',
      colorPrices: {
        Preto: 525.51,
        Branco: 699.99,
        Roxo: 743.45,
        'Camuflada · Squad': 525.51,
      },
      colorOldPrices: {
        Preto: 687.99,
        Branco: null,
        Roxo: null,
        'Camuflada · Squad': 687.99,
      },
      colorImages: {
        Preto: [
          { src: '/products/jbl-flip-7-preto-frente.png', alt: 'Caixa JBL Flip 7 preta vista de frente' },
          { src: '/products/jbl-flip-7-preto-ai-sound-boost.png', alt: 'JBL Flip 7 preta com destaque para AI Sound Boost' },
          { src: '/products/jbl-flip-7-preto-ip68.png', alt: 'Detalhe da proteção IP68 da JBL Flip 7 preta' },
          { src: '/products/jbl-flip-7-pushlock.png', alt: 'JBL Flip 7 preta com alça e mosquetão PushLock' },
        ],
        Branco: [
          { src: '/products/jbl-flip-7-branco.png', alt: 'Caixa de som JBL Flip 7 branca' },
        ],
        Roxo: [
          { src: '/products/jbl-flip-7-roxo.png', alt: 'Caixa de som JBL Flip 7 roxa com alça e mosquetão' },
        ],
        'Camuflada · Squad': [
          { src: '/products/jbl-flip-7-camuflada-squad.png', alt: 'Caixa de som JBL Flip 7 com estampa camuflada Squad' },
        ],
      },
    },
    specs: [
      ['Marca', 'JBL'], ['Modelo', 'Flip 7'],
      ['Modelo alfanumérico informado', 'JBLFLIP7REDAM (variante Squad)'],
      ['Cores disponíveis', 'Preto, branco, roxo e camuflada Squad'],
      ['JBL Pro Sound', 'Sim'], ['AI Sound Boost', 'Sim'],
      ['Autonomia informada', 'Até 16 h (14 h + até 2 h com Playtime Boost)'],
      ['Proteção', 'IP68 contra água e poeira'],
      ['Resistência a quedas', 'Até 1 m, conforme informação recebida'],
      ['Auracast', 'Conecta caixas JBL compatíveis; estéreo com duas Flip 7'],
      ['Bluetooth', 'Sim'], ['Wi-Fi', 'Não'], ['Entrada', 'USB-C'],
      ['Alimentação', 'USB'], ['Tempo de carregamento informado', '2,5 h'],
      ['Bateria', 'Recarregável de polímero de lítio'], ['Voltagem informada', '5 V'],
      ['Carregador incluído', 'Não'], ['Alça e mosquetão PushLock', 'Incluídos'],
      ['NFC', 'Não'], ['À prova d’água', 'Sim'], ['Uso ao ar livre', 'Sim'],
      ['Homologação Anatel', '100242407120'],
    ],
    notes: [
      'Valores informados: preto R$ 525,51 (de R$ 687,99); branco R$ 699,99; roxo R$ 743,45; camuflada Squad R$ 525,51 (de R$ 687,99). Confirme preços e estoque no anúncio.',
      'Não foi fornecido link real de compra; o botão adiciona o produto ao carrinho demonstrativo.',
    ],
    tags: ['jbl', 'caixa-de-som', 'bluetooth', 'audio', 'presentes'],
  },
  {
    id: 'jbl-go-5', slug: 'caixa-de-som-jbl-go-5-azul-bluetooth',
    name: 'Caixa de Som JBL Go 5 Bluetooth Portátil Azul',
    category: 'Acessórios e Tecnologia',
    detail: 'Som portátil com Auracast, proteção IP68 e oferta especial de R$ 119,95 no Pix.',
    description: 'A JBL Go 5 é uma caixa de som Bluetooth compacta para levar suas músicas com você. A classificação IP68 oferece proteção contra água e poeira. O Auracast permite parear caixas JBL compatíveis, e a conexão USB-C é usada para recarga.\n\nA autonomia técnica informada é de até 8 horas por carga. O título recebido menciona até 10 horas; como os dados técnicos enviados indicam 8 horas, esta página usa o valor técnico até confirmação do anúncio.',
    image: '/products/jbl-go-5-azul-principal.jpg', imageAlt: 'Caixa de som portátil JBL Go 5 azul',
    images: [
      { src: '/products/jbl-go-5-azul-principal.jpg', alt: 'JBL Go 5 azul vista de frente' },
      { src: '/products/jbl-go-5-destaque.jpg', alt: 'JBL Go 5 azul em imagem de divulgação' },
    ],
    price: 349.90, pixPrice: 119.95, oldPrice: null, purchaseUrl: '',
    variants: { voltage: '127/220 V' },
    specs: [
      ['Marca', 'JBL'], ['Linha', 'Go'], ['Modelo', 'Go 5'],
      ['Modelo alfanumérico', 'JBLGO5BLKBR'], ['Cor', 'Azul'], ['Voltagem informada', '127/220 V'],
      ['Potência RMS', '4,8 W'], ['Resposta de frequência', '100 Hz a 19 kHz'],
      ['Autonomia técnica informada', 'Até 8 h'], ['Conectividade', 'Bluetooth; Auracast'],
      ['Entrada', 'USB-C'], ['Tempo de carregamento', '3 h'], ['Classificação IP', 'IP68'],
      ['Resistente à água e ao pó', 'Sim'], ['Uso externo', 'Sim'],
      ['Dimensões', '10,1 × 7,74 × 4,3 cm'], ['Peso', '230 g'],
      ['Bateria', 'Íon de lítio recarregável'], ['Carregador incluído', 'Não'],
      ['Homologação Anatel', '78642507120'], ['Fabricante', 'Harman International Industries'],
    ],
    notes: [
      'Oferta especial de R$ 119,95 exclusiva no Pix. No cartão ou em outros meios, o preço é R$ 349,90. A oferta Pix substitui o desconto Pix geral para este produto; não acumula com ele.',
      'O título recebido informa até 10 horas de bateria, mas as especificações técnicas recebidas informam 8 horas. Confirmar no anúncio do vendedor.',
      'Imagem de divulgação pode apresentar outras cores; o produto cadastrado nesta oferta é azul.',
    ],
    tags: ['acessorios-tecnologia', 'jbl', 'caixa-de-som', 'bluetooth', 'audio'],
  },
  {
    id: 'chapinha-mq-max480-slim-titanium', slug: 'chapinha-mq-professional-max480-slim-titanium',
    name: 'Chapinha MQ Professional Max480 Slim Titanium',
    category: 'Eletrodomésticos',
    detail: 'Prancha iônica bivolt com placas flutuantes de titânio e ajuste até 250 °C.',
    description: 'A prancha MQ Professional Max480 Slim Titanium tem placas de titânio de 25 mm, tecnologia iônica e placas flutuantes que se ajustam às mechas. O controle digital oferece três níveis de temperatura, de 220 °C a 250 °C, com aquecimento informado em 45 segundos.\n\nConta com ponta fria, cabo giratório de 2,5 m e tecnologia Auto Bi-Volt para uso em 127/220 V. Indicada para cabelos secos.',
    image: '/products/chapinha-mq-max480-principal.jpg', imageAlt: 'Chapinha MQ Max480 Slim Titanium preta com placas douradas',
    images: [
      { src: '/products/chapinha-mq-max480-principal.jpg', alt: 'Chapinha MQ Max480 Slim Titanium aberta, com placas de titânio' },
      { src: '/products/chapinha-mq-max480-caixa.jpg', alt: 'Chapinha MQ Professional Max480 Slim Titanium com embalagem' },
      { src: '/products/chapinha-mq-max480-detalhes.jpg', alt: 'Detalhes da prancha MQ Max480 Slim Titanium e das placas' },
      { src: '/products/chapinha-mq-max480-controles.jpg', alt: 'Botão, display e níveis de temperatura da prancha MQ Max480' },
    ],
    price: 299.99, oldPrice: 559.99, purchaseUrl: '',
    variants: { voltage: '127/220 V (bivolt automático)' },
    specs: [
      ['Marca', 'MQ Professional'], ['Modelo', 'Max480 Slim Titanium'], ['Cor', 'Preto'],
      ['Modelo detalhado', 'Prancha'], ['Voltagem', '127/220 V · bivolt automático'],
      ['Material das placas', 'Titânio'], ['Largura das placas', '2,5 cm'],
      ['Placas flutuantes', 'Sim'], ['Tecnologias', 'HSC, MQ Max, Auto Bi-Volt e Ionic'],
      ['Funções', 'Alisar e cachear'], ['Função iônica', 'Sim'], ['Com vapor', 'Não'],
      ['Ponta fria', 'Sim'], ['Visor', 'Digital'], ['Regulador de temperatura', 'Sim'],
      ['Temperatura', '220 °C a 250 °C'], ['Níveis de temperatura', '3'],
      ['Tempo de aquecimento', '45 s'], ['Cabo giratório', 'Sim · 2,5 m'],
      ['Sem fio', 'Não'], ['Indicação de uso', 'Cabelos secos; todos os tipos de cabelo'],
    ],
    notes: ['Preço informado: de R$ 559,99 por R$ 299,99. Confirme disponibilidade e condições no anúncio de compra.'],
    tags: ['eletrodomesticos', 'beleza', 'cabelo', 'chapinha', 'presentes'],
  },
  {
    id: 'echo-dot-5-amazon-preto',
    slug: 'amazon-echo-dot-5a-geracao-preto-alexa',
    name: 'Amazon Echo Dot 5ª Geração Preto com Alexa',
    category: 'Presentes',
    detail: 'Smart speaker com Alexa, controle por voz, Wi-Fi, Bluetooth e áudio multi-room.',
    description: 'O Echo Dot Amazon de 5ª geração oferece reprodução de música, controle por voz e integração com dispositivos inteligentes compatíveis. Use a Alexa para controlar funções da casa conectada e reproduzir áudio em ambientes compatíveis com multi-room.\n\nO aparelho tem conexão Wi-Fi e Bluetooth, áudio em 360 graus e alimentação pela rede elétrica. Compatível, conforme informações recebidas, com Android 8.0, Fire OS 7.0 e iOS 14.',
    image: '/products/echo-dot-5-preto-ambiente.png',
    imageAlt: 'Amazon Echo Dot 5ª geração preto em uma mesa',
    images: [
      { src: '/products/echo-dot-5-preto-ambiente.png', alt: 'Echo Dot 5ª geração preto em uma mesa de trabalho' },
      { src: '/products/echo-dot-5-preto-recursos.png', alt: 'Echo Dot preto com informações sobre áudio e comando de voz' },
      { src: '/products/echo-dot-5-preto-controles.png', alt: 'Vista superior dos controles do Echo Dot 5ª geração preto' },
      { src: '/products/echo-dot-5-preto-casa-inteligente.png', alt: 'Echo Dot usado para controlar dispositivos de casa inteligente' },
    ],
    price: 419.29,
    oldPrice: 559.90,
    purchaseUrl: '',
    specs: [
      ['Marca', 'Amazon'], ['Linha', 'Echo Dot 5'], ['Modelo', 'Echo Dot 5ª geração'],
      ['Cor', 'Preto'], ['Assistente virtual', 'Alexa'],
      ['Funções', 'Controle por voz e toque, reprodução de música e controle de dispositivos compatíveis'],
      ['Áudio multi-room', 'Sim, em dispositivos compatíveis'], ['Áudio 360 graus', 'Sim'],
      ['Idiomas', 'Multilíngue'], ['Wi-Fi', 'Sim; 2,4 GHz e 5 GHz conforme ficha recebida'],
      ['Bluetooth', 'Sim'], ['Tela digital', 'Não'], ['Câmera', 'Não'],
      ['Alimentação', 'Corrente elétrica'], ['Compatibilidade informada', 'Android 8.0, Fire OS 7.0 e iOS 14'],
      ['Altura', '10 cm'], ['Largura', '10 cm'], ['Profundidade', '8,9 cm'],
      ['Peso', '304 g'], ['Homologação Anatel', '168642201698'],
    ],
    notes: [
      'Preço informado: R$ 419,29; preço anterior: R$ 559,90. Confirme preço e disponibilidade no anúncio.',
      'A ficha recebida contém campos conflitantes ou atípicos (tela indicada como ausente mas com tamanho, câmera indicada como ausente mas com resolução, e diâmetro de 1 m). Esses dados foram omitidos; confirme com o vendedor.',
      'Não foi fornecido link real de compra; o botão adiciona o item ao carrinho demonstrativo.',
    ],
    tags: ['amazon', 'echo-dot', 'alexa', 'caixa-de-som', 'smart-home', 'presentes'],
      },

  {
    id: 'smartwatch-qcy-gt-s8',
    slug: 'smartwatch-qcy-gt-s8-preto',
    name: 'Smartwatch QCY GT S8 AMOLED 1,43 pol. Preto',
    category: 'Acessórios e Tecnologia',
    detail: 'Relógio esportivo com tela AMOLED, chamadas Bluetooth e mais de 100 modos de treino.',
    description: 'Smartwatch QCY GT S8 com tela AMOLED de 1,43 polegada, chamadas Bluetooth e mais de 100 modos esportivos. A bateria de 280 mAh oferece autonomia informada de até 10 dias. Monitora frequência cardíaca, sono, passos e calorias; compatível com Android e iOS. A ficha recebida tem informações conflitantes sobre resistência à água: indica que não é resistente, mas também informa IPX8 e 1 m. Confirme com o fabricante antes de expor à água.',
    image: '/products/img.eletro50.png',
    imageAlt: 'Smartwatch QCY GT S8 preto com pulseira de silicone',
    images: [
      { src: '/products/img.eletro50.png', alt: 'Smartwatch QCY GT S8 preto' },
      { src: '/products/img.eletro51.png', alt: 'Mais de 100 modos esportivos do smartwatch QCY GT S8' },
      { src: '/products/img.eletro52.png', alt: 'Relógios QCY GT S8 nas cores preta e branca e detalhes da tela AMOLED' },
      { src: '/products/img.eletro53.png', alt: 'Recursos de saúde, frequência cardíaca, sono e SpO2 apresentados no relógio' },
      { src: '/products/img.eletro54.png', alt: 'Tela AMOLED HD de 1,43 polegada do smartwatch QCY GT S8' },
    ],
    price: 215.42,
    oldPrice: 349.99,
    purchaseUrl: '',
    specs: [
      ['Marca', 'QCY'], ['Linha', 'Watch'], ['Modelo', 'GT S8'], ['Modelo alfanumérico', 'WA23S8A'],
      ['Versão', 'Sport'], ['Cor da caixa', 'Preto'], ['Material da caixa', 'ABS'],
      ['Material do bisel', 'Plástico'], ['Material da pulseira', 'Silicone'], ['Tipo de pulseira', 'Esportiva'],
      ['Tela', 'AMOLED de 1,43 polegada'], ['Tamanho da caixa', '44 mm'],
      ['Conectividade', 'Bluetooth'], ['Compatibilidade', 'Android e iOS'],
      ['Chamadas', 'Microfone e alto-falante integrados'], ['Modos esportivos', 'Mais de 100'],
      ['Funções', 'Frequência cardíaca, calorias, passos, sono, menstruação e calculadora'],
      ['Bateria', '280 mAh; autonomia informada de até 10 dias'], ['Acessório incluído', 'Cabo para recarga'],
      ['Resistência à água', 'Informações divergentes na ficha; confirmar antes de usar'],
      ['Classificação informada', 'IPX8 e profundidade de 1 m, em conflito com a indicação “não resistente”'],
      ['Homologação Anatel', '233832303372'],
    ],
    notes: [
      'Preço promocional informado: R$ 215,42; preço anterior informado: R$ 349,99. Confirme o valor e a disponibilidade no anúncio de compra.',
      'A informação sobre resistência à água está divergente na ficha fornecida; valide a classificação com o fabricante antes de mergulhar ou molhar o relógio.',
      'O link real de compra não foi fornecido; o botão usa o carrinho demonstrativo do site.',
    ],
    tags: ['qcy', 'smartwatch', 'relogio', 'fitness', 'acessorios-tecnologia', 'presentes'],
  },

{
  "id": "playstation-5-slim-disk-1tb-astro-bot-gran-turismo-7",
  "slug": "playstation-5-slim-disk-1tb-astro-bot-gran-turismo-7",
  "name": "PlayStation 5 Slim Disk 1 TB com Astro Bot e Gran Turismo 7",
  "category": "Games",
  "detail": "Console PS5 Slim com leitor de discos, 1 TB, um controle e vouchers de ASTRO BOT e Gran Turismo 7.",
  "description": "Pacote PlayStation 5 Slim Disk branco com armazenamento de 1 TB, um controle sem fio, cabos e vouchers para os jogos completos ASTRO BOT e Gran Turismo 7, conforme as informações fornecidas.\n\nO leitor reproduz discos Blu-ray 4K Ultra HD, Blu-ray e DVDs. A duração da bateria do controle depende do uso.",
  "image": "/products/ps5-slim-astrobot-gt7-kit.png",
  "imageAlt": "Pacote PlayStation 5 Slim branco com leitor de discos, controle e vouchers de Astro Bot e Gran Turismo 7",
  "images": [
    {
      "src": "/products/ps5-slim-astrobot-gt7-kit.png",
      "alt": "Pacote PS5 Slim Disk 1 TB com Astro Bot, Gran Turismo 7 e controle"
    },
    {
      "src": "/products/ps5-slim-astrobot-gt7-caixa.png",
      "alt": "Caixa do pacote PlayStation 5 com Astro Bot e Gran Turismo 7"
    },
    {
      "src": "/products/ps5-slim-astrobot-gt7-console.png",
      "alt": "Console PlayStation 5 Slim branco com leitor de discos"
    },
    {
      "src": "/products/ps5-slim-astrobot-gt7-design.png",
      "alt": "Imagem promocional sobre o design compacto do PlayStation 5 Slim"
    }
  ],
  "price": 4459.85,
  "oldPrice": 5699.99,
  "purchaseUrl": "",
  "specs": [
    [
      "Marca",
      "Sony"
    ],
    [
      "Linha",
      "PlayStation 5"
    ],
    [
      "Modelo",
      "PlayStation 5"
    ],
    [
      "Submodelo",
      "Slim"
    ],
    [
      "Edição indicada no texto",
      "Edição Digital (diverge do título Disk e da descrição do leitor)"
    ],
    [
      "Modelo alfanumérico",
      "CFI-2014B"
    ],
    [
      "Cor",
      "Branco"
    ],
    [
      "Capacidade",
      "1 TB"
    ],
    [
      "Controles incluídos",
      "Sim · 1 controle"
    ],
    [
      "Tela tátil",
      "Não"
    ],
    [
      "Peso",
      "4,9 kg"
    ],
    [
      "Altura × largura × profundidade",
      "35,9 × 43,1 × 16,9 cm"
    ],
    [
      "Eficiência energética",
      "A"
    ],
    [
      "Região de comercialização",
      "Brasileira"
    ],
    [
      "Fabricante",
      "Sony"
    ],
    [
      "Conectividade",
      "Wi-Fi e HDMI"
    ],
    [
      "Tipo de console",
      "De mesa"
    ],
    [
      "Ano de lançamento informado",
      "2025"
    ],
    [
      "Homologação Anatel",
      "101652210911"
    ],
    [
      "Acessórios informados",
      "PS5 Slim Disk, controle, cabos e vouchers de Astro Bot e Gran Turismo 7"
    ],
    [
      "Jogos incluídos",
      "ASTRO BOT e Gran Turismo 7"
    ],
    [
      "Tipo de alimentação",
      "Corrente doméstica"
    ],
    [
      "Leitor de discos",
      "Blu-ray 4K Ultra HD, Blu-ray e DVD"
    ],
    [
      "Inclui jogos",
      "Sim"
    ],
    [
      "É emulador",
      "Não"
    ]
  ],
  "notes": [
    "A ficha recebida informa “Edição Digital”, enquanto o título diz “Disk” e a descrição menciona leitor de discos. Confirme a edição exata no anúncio do vendedor antes da compra.",
    "O preço e a disponibilidade devem ser confirmados no anúncio de compra.",
    "O link externo de compra não foi fornecido; o produto aparece no catálogo e no carrinho demonstrativo."
  ],
  "tags": [
    "games",
    "playstation",
    "console",
    "presentes"
  ]
}

,
{
  "id": "cascata-natal-laruno-20m-800-leds",
  "slug": "cascata-natal-laruno-20m-800-leds",
  "name": "Cascata de Natal LARUNO 20 m com 800 LEDs Branco Quente",
  "category": "Iluminação Natalina",
  "detail": "Cortina de luz fixa com 800 LEDs em 20 m, proteção IP44 e conectores extensíveis.",
  "description": "Cascata de Natal LARUNO com 20 metros, 800 LEDs em luz branco quente e iluminação fixa. A estrutura possui conectores macho e fêmea para emendar unidades compatíveis.\n\nConforme os dados fornecidos, possui proteção IP44 e pode ser instalada em áreas externas cobertas, como varandas e sacadas. Alimentação por corrente doméstica. Selecione a voltagem compatível antes da compra.",
  "image": "/products/cascata-laruno-20m-800-leds.jpg",
  "imageAlt": "Cascata de Natal LARUNO de 20 m com LEDs branco quente instalada em uma fachada",
  "images": [
    {
      "src": "/products/cascata-laruno-20m-800-leds.jpg",
      "alt": "Cascata natalina de 20 m e 800 LEDs branco quente em uma fachada"
    },
    {
      "src": "/products/cascata-laruno-20m-800-leds-detalhes.jpg",
      "alt": "Cascata de Natal instalada em fachada e características do produto"
    },
    {
      "src": "/products/cascata-laruno-20m-800-leds-conectores.jpg",
      "alt": "Detalhe das medidas alternadas e dos conectores macho e fêmea"
    },
    {
      "src": "/products/cascata-laruno-20m-800-leds-uso.jpg",
      "alt": "Cascata de LEDs branco quente instalada em área externa"
    }
  ],
  "price": 139.99,
  "oldPrice": 399.99,
  "purchaseUrl": "",
  "variants": {
    "voltageOptions": [
      "110 V",
      "220 V"
    ]
  },
  "specs": [
    [
      "Fabricante",
      "DTimp"
    ],
    [
      "Marca",
      "LARUNO"
    ],
    [
      "Modelo",
      "Cascata 800 LEDs"
    ],
    [
      "Cor das luzes",
      "Branco quente"
    ],
    [
      "Comprimento",
      "20 m"
    ],
    [
      "Quantidade de luzes",
      "800 LEDs"
    ],
    [
      "Tipo de alimentação",
      "Corrente doméstica"
    ],
    [
      "Ambientes",
      "Interior e exterior coberto"
    ],
    [
      "Grau de proteção informado",
      "IP44"
    ],
    [
      "Tipo de apresentação",
      "Cascata fixa"
    ],
    [
      "Conectores",
      "Macho e fêmea para extensão"
    ],
    [
      "Controle remoto",
      "Não"
    ],
    [
      "Cor do cabo",
      "Branco"
    ],
    [
      "Caixa de controle",
      "Não"
    ],
    [
      "Quantidade de funções",
      "1"
    ],
    [
      "Voltagem",
      "Selecione 110 V ou 220 V"
    ]
  ],
  "notes": [
    "Uma das imagens fornecidas informa 400 LEDs, enquanto o título e a descrição indicam 800 LEDs. Confirme a quantidade correspondente ao modelo anunciado antes da compra.",
    "A especificação IP44 foi fornecida pelo vendedor; para uso externo, siga as instruções de instalação e mantenha as conexões protegidas.",
    "O link externo do anúncio não foi fornecido. O checkout só poderá cobrar quando as credenciais do gateway estiverem configuradas."
  ],
  "tags": [
    "natal",
    "iluminacao",
    "presentes"
  ]
}
];

