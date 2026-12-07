/* =========================================
   CONTEÚDO DAS ILHAS
   Cada ilha possui 5 perguntas
========================================= */

const ilhas = {

  enem: {
    nome: "Ilha do ENEM",
    icone: "📝",
    introducao: "Nesta ilha, você vai conhecer o ENEM e tomar decisões sobre a preparação, a prova e o uso da nota para tentar uma vaga no ensino superior.",

    perguntas: [
      {
        texto: "Você decidiu usar o ENEM como caminho para entrar na universidade. Qual é uma boa primeira atitude?",
        opcoes: [
          { texto: "Conferir o edital e entender as datas, regras e etapas da prova.", correta: true, retorno: "Boa escolha! Consultar as informações oficiais ajuda a evitar perder prazos." },
          { texto: "Esperar a prova acontecer para descobrir como se inscrever.", correta: false, retorno: "A inscrição acontece antes da prova. Acompanhe o cronograma oficial." },
          { texto: "Escolher qualquer data de prova por conta própria.", correta: false, retorno: "As datas são definidas pela organização do exame." }
        ]
      },
      {
        texto: "Durante a preparação, você percebe que tem dificuldade em algumas matérias. O que fazer?",
        opcoes: [
          { texto: "Ignorar essas matérias e estudar apenas o que já sabe.", correta: false, retorno: "Revisar somente os assuntos fáceis pode deixar lacunas importantes." },
          { texto: "Organizar um plano de estudos e praticar com questões anteriores.", correta: true, retorno: "Isso mesmo! Planejamento e prática ajudam a identificar dúvidas." },
          { texto: "Estudar todo o conteúdo de uma só vez, sem pausas.", correta: false, retorno: "Uma rotina organizada, com pausas, tende a ser mais sustentável." }
        ]
      },
      {
        texto: "Depois de receber sua nota, qual deve ser o próximo passo?",
        opcoes: [
          { texto: "Verificar os processos seletivos que aceitam a nota e seus critérios.", correta: true, retorno: "Correto! Cada processo pode ter regras, pesos e prazos próprios." },
          { texto: "Presumir que a nota garante automaticamente uma vaga.", correta: false, retorno: "A nota não garante aprovação automática." },
          { texto: "Compartilhar sua senha e seus dados de inscrição com outras pessoas.", correta: false, retorno: "Mantenha seus dados de acesso protegidos." }
        ]
      },
      {
        texto: "Você quer saber quais conteúdos estudar para a prova. Qual é a melhor fonte?",
        opcoes: [
          { texto: "O edital e a matriz de referência divulgados oficialmente.", correta: true, retorno: "Exatamente! Os documentos oficiais orientam sua preparação." },
          { texto: "Uma lista aleatória encontrada em uma rede social.", correta: false, retorno: "Confira sempre as referências oficiais." },
          { texto: "Somente os assuntos de que você mais gosta.", correta: false, retorno: "É importante estudar as diferentes áreas cobradas." }
        ]
      },
      {
        texto: "No dia anterior à prova, como você deve se organizar?",
        opcoes: [
          { texto: "Conferir local, horário, documentos e orientações oficiais.", correta: true, retorno: "Boa decisão! Organização ajuda a evitar imprevistos." },
          { texto: "Deixar para descobrir o local quando sair de casa.", correta: false, retorno: "Confira o local com antecedência." },
          { texto: "Ignorar as orientações sobre o que levar.", correta: false, retorno: "Leia as regras para saber quais itens são permitidos." }
        ]
      }
    ]
  },

  sisu: {
    nome: "Ilha do Sisu",
    icone: "💻",
    introducao: "Descubra como o Sisu utiliza resultados do ENEM para selecionar candidatos para vagas em instituições públicas participantes.",

    perguntas: [
      {
        texto: "Antes de escolher um curso no Sisu, o que é importante verificar?",
        opcoes: [
          { texto: "Instituição, curso, campus, turno e requisitos.", correta: true, retorno: "Muito bem! Esses detalhes fazem diferença na escolha." },
          { texto: "Somente a primeira opção que aparecer.", correta: false, retorno: "Compare as opções antes de decidir." },
          { texto: "Apenas a distância entre sua casa e a instituição.", correta: false, retorno: "A localização importa, mas existem outros critérios." }
        ]
      },
      {
        texto: "A nota de corte aparece durante o processo. Como interpretá-la?",
        opcoes: [
          { texto: "Como uma referência parcial, que pode mudar durante as inscrições.", correta: true, retorno: "Correto! Ela pode variar durante o período de inscrições." },
          { texto: "Como garantia definitiva de aprovação.", correta: false, retorno: "A nota parcial não garante a classificação final." },
          { texto: "Como uma nota que nunca se altera.", correta: false, retorno: "A nota de corte pode mudar." }
        ]
      },
      {
        texto: "Após o resultado, qual atitude é adequada?",
        opcoes: [
          { texto: "Conferir o resultado e seguir as orientações e prazos da instituição.", correta: true, retorno: "Isso mesmo! Acompanhe as instruções oficiais." },
          { texto: "Aguardar sem consultar nenhuma publicação.", correta: false, retorno: "É importante acompanhar os prazos." },
          { texto: "Considerar que a inscrição já concluiu a matrícula.", correta: false, retorno: "A matrícula pode exigir procedimentos adicionais." }
        ]
      },
      {
        texto: "Você está em dúvida entre duas opções de curso. O que deve fazer?",
        opcoes: [
          { texto: "Comparar os cursos, instituições, turnos e suas prioridades.", correta: true, retorno: "Boa escolha! Uma decisão informada considera seus objetivos." },
          { texto: "Escolher apenas pelo nome mais conhecido.", correta: false, retorno: "Analise também o curso e as condições da vaga." },
          { texto: "Selecionar sem ler as informações da opção.", correta: false, retorno: "Leia os detalhes antes de confirmar suas escolhas." }
        ]
      },
      {
        texto: "Você foi selecionado e precisa seguir para a próxima etapa. O que fazer?",
        opcoes: [
          { texto: "Consultar o calendário e os documentos exigidos pela instituição.", correta: true, retorno: "Correto! Cada instituição divulga orientações para a matrícula." },
          { texto: "Esperar que a matrícula aconteça automaticamente.", correta: false, retorno: "A seleção não substitui os procedimentos de matrícula." },
          { texto: "Ignorar as convocações oficiais.", correta: false, retorno: "Acompanhe as convocações para não perder os prazos." }
        ]
      }
    ]
  },

  prouni: {
    nome: "Ilha do Prouni",
    icone: "🎁",
    introducao: "Nesta jornada, você vai conhecer o Prouni, programa que oferece bolsas de estudo em instituições privadas de ensino superior, conforme critérios definidos em edital.",

    perguntas: [
      {
        texto: "Você quer tentar uma bolsa pelo Prouni. Qual informação precisa conferir?",
        opcoes: [
          { texto: "Os critérios de participação e as regras da edição no edital.", correta: true, retorno: "Correto! Os critérios devem ser conferidos no edital vigente." },
          { texto: "Apenas a localização da instituição.", correta: false, retorno: "A localização não substitui os critérios de participação." },
          { texto: "Uma lista antiga de documentos, sem conferir a edição atual.", correta: false, retorno: "As regras podem mudar. Consulte as orientações atuais." }
        ]
      },
      {
        texto: "Ao escolher cursos e instituições, o que é importante observar?",
        opcoes: [
          { texto: "Curso, instituição, modalidade e condições da bolsa.", correta: true, retorno: "Boa! Compare as opções e leia as condições." },
          { texto: "Somente o nome mais conhecido da instituição.", correta: false, retorno: "Considere também o curso e as condições da bolsa." },
          { texto: "Escolher sem verificar se o curso está disponível.", correta: false, retorno: "Confira as opções disponíveis." }
        ]
      },
      {
        texto: "Onde confirmar as informações da seleção?",
        opcoes: [
          { texto: "Nos canais oficiais do programa.", correta: true, retorno: "Isso mesmo! Use os canais oficiais para conferir resultados e prazos." },
          { texto: "Em mensagens encaminhadas sem fonte.", correta: false, retorno: "Mensagens sem fonte podem conter informações incorretas." },
          { texto: "Em publicações antigas de qualquer página.", correta: false, retorno: "Procure informações atualizadas e oficiais." }
        ]
      },
      {
        texto: "Você encontrou uma bolsa que parece adequada. O que deve conferir antes de escolhê-la?",
        opcoes: [
          { texto: "Se o curso, turno, instituição e modalidade correspondem ao que procura.", correta: true, retorno: "Muito bem! Confira todos os detalhes da bolsa." },
          { texto: "Somente se o nome da instituição é conhecido.", correta: false, retorno: "É necessário observar também o curso e as condições." },
          { texto: "Se um amigo escolheria a mesma opção.", correta: false, retorno: "A escolha deve considerar seus objetivos." }
        ]
      },
      {
        texto: "Após ser pré-selecionado, qual é a atitude correta?",
        opcoes: [
          { texto: "Seguir as instruções e os prazos para comprovar as informações solicitadas.", correta: true, retorno: "Correto! A pré-seleção pode exigir etapas de comprovação." },
          { texto: "Considerar a bolsa confirmada sem realizar outras etapas.", correta: false, retorno: "Verifique as etapas necessárias para confirmar a bolsa." },
          { texto: "Deixar para enviar documentos depois do prazo.", correta: false, retorno: "Respeite os prazos divulgados." }
        ]
      }
    ]
  },

  vestibular: {
    nome: "Ilha do Vestibular",
    icone: "🎓",
    introducao: "Explore como funcionam os vestibulares, conheça os editais das instituições e escolha como se preparar para o processo seletivo.",

    perguntas: [
      {
        texto: "Você encontrou um vestibular de uma universidade que gostaria de cursar. O que deve consultar primeiro?",
        opcoes: [
          { texto: "O edital, com regras, conteúdo, datas e etapas.", correta: true, retorno: "Isso mesmo! O edital reúne as informações oficiais." },
          { texto: "Somente comentários de candidatos nas redes sociais.", correta: false, retorno: "Relatos não substituem as informações oficiais." },
          { texto: "A lista de aprovados de anos anteriores e nada mais.", correta: false, retorno: "A lista anterior não informa as regras atuais." }
        ]
      },
      {
        texto: "Como descobrir quais assuntos serão cobrados?",
        opcoes: [
          { texto: "Consultar o conteúdo programático divulgado pela instituição.", correta: true, retorno: "Correto! O conteúdo programático orienta sua preparação." },
          { texto: "Estudar apenas assuntos escolhidos aleatoriamente.", correta: false, retorno: "Use o conteúdo indicado no edital." },
          { texto: "Confiar em uma previsão não oficial.", correta: false, retorno: "Previsões não substituem o conteúdo oficial." }
        ]
      },
      {
        texto: "Ao finalizar a inscrição, o que é importante fazer?",
        opcoes: [
          { texto: "Guardar o comprovante e acompanhar as próximas publicações.", correta: true, retorno: "Muito bem! Acompanhe as etapas seguintes." },
          { texto: "Apagar todos os dados da inscrição.", correta: false, retorno: "Guarde os comprovantes e informações importantes." },
          { texto: "Deixar de verificar o local da prova.", correta: false, retorno: "Confira as orientações e o local." }
        ]
      },
      {
        texto: "A universidade oferece mais de uma modalidade de seleção. O que fazer?",
        opcoes: [
          { texto: "Ler as diferenças entre as modalidades e verificar em qual pode participar.", correta: true, retorno: "Boa decisão! As modalidades podem ter regras diferentes." },
          { texto: "Escolher sem verificar os requisitos.", correta: false, retorno: "Confira os requisitos antes de se inscrever." },
          { texto: "Presumir que todas têm as mesmas etapas.", correta: false, retorno: "Cada processo pode ter um formato próprio." }
        ]
      },
      {
        texto: "A instituição divulga a convocação dos aprovados. Qual é o próximo passo?",
        opcoes: [
          { texto: "Conferir a convocação, os documentos e o prazo de matrícula.", correta: true, retorno: "Exatamente! Acompanhar a convocação é essencial." },
          { texto: "Esperar sem verificar as datas.", correta: false, retorno: "Os prazos podem ser curtos." },
          { texto: "Achar que a aprovação dispensa matrícula.", correta: false, retorno: "A matrícula normalmente exige procedimentos específicos." }
        ]
      }
    ]
  },

  pss: {
    nome: "Ilha do PSS",
    icone: "📋",
    introducao: "Conheça o Processo Seletivo Seriado (PSS): uma forma de seleção que pode distribuir avaliações ao longo de etapas do ensino médio, conforme a instituição.",

    perguntas: [
      {
        texto: "Sua escola comentou sobre um processo seriado. O que você deve descobrir?",
        opcoes: [
          { texto: "Como as etapas funcionam e quais instituições adotam esse processo.", correta: true, retorno: "Isso mesmo! O formato depende da instituição." },
          { texto: "Que todos os PSS têm exatamente as mesmas regras.", correta: false, retorno: "Cada instituição pode ter seu próprio regulamento." },
          { texto: "Que só é necessário se preocupar no último ano.", correta: false, retorno: "Etapas anteriores também podem contar." }
        ]
      },
      {
        texto: "Como se preparar para uma avaliação de uma etapa?",
        opcoes: [
          { texto: "Consultar o conteúdo e as orientações oficiais daquela etapa.", correta: true, retorno: "Correto! Use as orientações oficiais para organizar os estudos." },
          { texto: "Ignorar as etapas anteriores.", correta: false, retorno: "Confira como cada etapa compõe o processo." },
          { texto: "Estudar sem saber o que será avaliado.", correta: false, retorno: "Conhecer o conteúdo ajuda a direcionar a preparação." }
        ]
      },
      {
        texto: "O que fazer depois de realizar uma etapa?",
        opcoes: [
          { texto: "Acompanhar os resultados e guardar as informações do processo.", correta: true, retorno: "Muito bem! Acompanhe os comunicados." },
          { texto: "Presumir que já foi aprovado no curso.", correta: false, retorno: "A aprovação depende das regras e das etapas." },
          { texto: "Deixar de acompanhar as próximas etapas.", correta: false, retorno: "Fique atento ao calendário." }
        ]
      },
      {
        texto: "Você está participando de um PSS com etapas em anos diferentes. O que é importante?",
        opcoes: [
          { texto: "Acompanhar o calendário e entender como cada etapa será considerada.", correta: true, retorno: "Isso mesmo! O acompanhamento contínuo é importante." },
          { texto: "Comparecer somente à última etapa, sem verificar as regras.", correta: false, retorno: "As etapas anteriores podem fazer parte da avaliação." },
          { texto: "Ignorar comunicados entre uma etapa e outra.", correta: false, retorno: "Os comunicados trazem orientações importantes." }
        ]
      },
      {
        texto: "Uma nova etapa será realizada. Como confirmar o que levar e onde comparecer?",
        opcoes: [
          { texto: "Consultar o comprovante e as orientações oficiais atualizadas.", correta: true, retorno: "Correto! Confira local, horário e documentos." },
          { texto: "Usar informações de um colega de outra instituição.", correta: false, retorno: "As orientações podem variar entre instituições." },
          { texto: "Descobrir o local apenas no dia da avaliação.", correta: false, retorno: "Verifique o local com antecedência." }
        ]
      }
    ]
  },

  parana: {
    nome: "Ilha da Prova Paraná Mais",
    icone: "🇧🇷",
    introducao: "Nesta ilha, você vai explorar a Prova Paraná Mais e entender como acompanhar as orientações, os resultados e as possibilidades relacionadas ao acesso ao ensino superior no Paraná.",

    perguntas: [
      {
        texto: "Você quer entender como participar da Prova Paraná Mais. Onde procurar as orientações?",
        opcoes: [
          { texto: "Nos comunicados e canais oficiais da educação do Paraná.", correta: true, retorno: "Correto! Consulte as orientações oficiais." },
          { texto: "Em informações antigas sem verificar a edição.", correta: false, retorno: "Confira se a informação corresponde à edição atual." },
          { texto: "Somente em comentários de redes sociais.", correta: false, retorno: "Comentários não substituem as orientações oficiais." }
        ]
      },
      {
        texto: "Antes da avaliação, qual atitude ajuda a se organizar?",
        opcoes: [
          { texto: "Conferir as orientações, datas e conteúdos divulgados.", correta: true, retorno: "Muito bem! Organização começa pela leitura das orientações." },
          { texto: "Não verificar o calendário.", correta: false, retorno: "Acompanhe as datas." },
          { texto: "Confiar apenas em informações repassadas informalmente.", correta: false, retorno: "Confirme as informações nos canais oficiais." }
        ]
      },
      {
        texto: "Depois da avaliação, o que fazer?",
        opcoes: [
          { texto: "Acompanhar a divulgação dos resultados e as orientações seguintes.", correta: true, retorno: "Isso mesmo! Verifique os resultados e os próximos passos." },
          { texto: "Assumir que a participação garante uma vaga.", correta: false, retorno: "A participação não significa aprovação automática." },
          { texto: "Ignorar os comunicados posteriores.", correta: false, retorno: "Os comunicados podem trazer prazos importantes." }
        ]
      },
      {
        texto: "Você ouviu que a avaliação pode estar relacionada a oportunidades de ingresso. O que deve fazer?",
        opcoes: [
          { texto: "Verificar quais instituições e processos reconhecem o resultado, conforme as regras vigentes.", correta: true, retorno: "Correto! Confira como o resultado pode ser utilizado." },
          { texto: "Presumir que o resultado vale para qualquer universidade.", correta: false, retorno: "A utilização depende das regras das instituições." },
          { texto: "Não consultar as informações sobre utilização da nota.", correta: false, retorno: "Leia as orientações para entender as possibilidades." }
        ]
      },
      {
        texto: "A escola divulgou orientações sobre a avaliação. Como agir?",
        opcoes: [
          { texto: "Ler as orientações e tirar dúvidas com a equipe responsável.", correta: true, retorno: "Muito bem! Assim você esclarece dúvidas com antecedência." },
          { texto: "Ignorar as informações por achar que todos já sabem.", correta: false, retorno: "Leia os comunicados para não perder detalhes." },
          { texto: "Compartilhar informações sem confirmar se estão corretas.", correta: false, retorno: "Confirme os dados antes de repassá-los." }
        ]
      }
    ]
  }

};


/* =========================================
   IDENTIFICAÇÃO DA ILHA
========================================= */

const parametros = new URLSearchParams(window.location.search);

const chaveIlha = parametros.get("ilha") || "enem";

const ilha = ilhas[chaveIlha] || ilhas.enem;


/* =========================================
   ELEMENTOS DA INTERFACE
========================================= */

const titulo = document.getElementById("titulo-ilha");
const icone = document.getElementById("icone-ilha");
const introducao = document.getElementById("introducao-ilha");

const pergunta = document.getElementById("pergunta");
const opcoes = document.getElementById("opcoes");

const feedback = document.getElementById("feedback");
const continuar = document.getElementById("continuar");

const contador = document.getElementById("contador-pergunta");
const progresso = document.getElementById("progresso");

const vidasElemento = document.getElementById("vidas");


/* =========================================
   VARIÁVEIS DO JOGO
========================================= */

let etapaAtual = 0;
let pontos = 0;
let vidas = 3;
let respondeu = false;


/* =========================================
   INFORMAÇÕES DA ILHA
========================================= */

titulo.textContent = ilha.nome;
icone.textContent = ilha.icone;
introducao.textContent = ilha.introducao;


/* =========================================
   SISTEMA DE VIDAS
========================================= */

function atualizarVidas() {

  if (!vidasElemento) return;

  vidasElemento.textContent =
    "❤️ ".repeat(vidas) +
    "🖤 ".repeat(3 - vidas);

  vidasElemento.setAttribute(
    "aria-label",
    `${vidas} de 3 vidas restantes`
  );

}


/* =========================================
   MOSTRAR PERGUNTA
========================================= */

function mostrarPergunta() {

  respondeu = false;

  const etapa = ilha.perguntas[etapaAtual];

  contador.textContent =
    `Etapa ${etapaAtual + 1} de ${ilha.perguntas.length}`;

  progresso.style.width =
    `${(etapaAtual / ilha.perguntas.length) * 100}%`;

  pergunta.textContent = etapa.texto;

  feedback.textContent = "";

  opcoes.innerHTML = "";

  continuar.hidden = true;

  // Remove qualquer ação anterior do botão.
  continuar.onclick = null;

  etapa.opcoes.forEach((opcao) => {

    const botao = document.createElement("button");

    botao.className = "opcao";
    botao.type = "button";
    botao.textContent = opcao.texto;

    botao.addEventListener("click", () => {
      selecionarOpcao(botao, opcao);
    });

    opcoes.appendChild(botao);

  });

  atualizarVidas();

}


/* =========================================
   SELECIONAR RESPOSTA
========================================= */

function selecionarOpcao(botaoSelecionado, opcaoEscolhida) {

  if (respondeu || vidas <= 0) return;

  respondeu = true;

  const botoes = [...opcoes.querySelectorAll("button")];

  botoes.forEach((botao) => {

    botao.disabled = true;

    const dado = ilha.perguntas[etapaAtual].opcoes.find(
      item => item.texto === botao.textContent
    );

    if (dado && dado.correta) {
      botao.classList.add("correta");
    }

  });

  if (opcaoEscolhida.correta) {

    pontos++;

    feedback.textContent =
      "✓ " + opcaoEscolhida.retorno;

  } else {

    vidas--;

    botaoSelecionado.classList.add("incorreta");

    feedback.textContent =
      "✕ " + opcaoEscolhida.retorno +
      ` Você perdeu uma vida. Restam ${vidas}.`;

    atualizarVidas();

  }

  botaoSelecionado.classList.add("selecionada");

  // Se as vidas acabaram, encerra a tentativa.
  if (vidas <= 0) {

    mostrarFimDeJogo();

    return;

  }

  continuar.hidden = false;

  continuar.textContent =
    etapaAtual === ilha.perguntas.length - 1
      ? "Ver resultado →"
      : "Próxima situação →";

  // O botão só avança quando o jogador clica nele.
  continuar.onclick = avancarPergunta;

}


/* =========================================
   AVANÇAR PERGUNTA
========================================= */

function avancarPergunta() {

  if (vidas <= 0) return;

  etapaAtual++;

  if (etapaAtual < ilha.perguntas.length) {

    mostrarPergunta();

  } else {

    mostrarResultado();

  }

}


/* =========================================
   FIM DE JOGO
========================================= */

function mostrarFimDeJogo() {

  contador.textContent = "Fim de tentativa";

  pergunta.textContent = "Suas vidas acabaram!";

  opcoes.innerHTML = "";

  const mensagem = document.createElement("p");

  mensagem.className = "tela-final";

  mensagem.textContent =
    `Você chegou à etapa ${etapaAtual + 1}, mas perdeu suas três vidas. Reinicie a fase para tentar novamente desde o começo.`;

  opcoes.appendChild(mensagem);

  feedback.textContent =
    "Suas vidas serão restauradas quando você reiniciar esta fase.";

  continuar.hidden = false;

  continuar.textContent = "Reiniciar fase";

  continuar.onclick = reiniciarFase;

}


/* =========================================
   REINICIAR FASE
========================================= */

function reiniciarFase() {

  etapaAtual = 0;

  pontos = 0;

  vidas = 3;

  respondeu = false;

  atualizarVidas();

  mostrarPergunta();

}


/* =========================================
   RESULTADO E DESBLOQUEIO
========================================= */

function mostrarResultado() {

  contador.textContent = "Jornada concluída";

  progresso.style.width = "100%";

  pergunta.textContent =
    `Você concluiu a jornada da ${ilha.nome}!`;

  opcoes.innerHTML = "";

  // Registra a conclusão da ilha.
  const chaveProgresso = "arquipelagoIlhasConcluidas";

  let concluidas = [];

  try {

    concluidas =
      JSON.parse(sessionStorage.getItem(chaveProgresso)) || [];

  } catch {

    concluidas = [];

  }

  if (!concluidas.includes(chaveIlha)) {

    concluidas.push(chaveIlha);

    sessionStorage.setItem(
      chaveProgresso,
      JSON.stringify(concluidas)
    );

  }

  // Sequência obrigatória das ilhas.
  const sequencia = [
    "enem",
    "sisu",
    "prouni",
    "vestibular",
    "pss",
    "parana"
  ];

  const indiceAtual = sequencia.indexOf(chaveIlha);

  const proximaIlha = sequencia[indiceAtual + 1];

  const nomes = {
    enem: "ENEM",
    sisu: "Sisu",
    prouni: "Prouni",
    vestibular: "Vestibular",
    pss: "PSS",
    parana: "Prova Paraná Mais"
  };

  // Mostra a pontuação.
  const resultado = document.createElement("p");

  resultado.className = "feedback";

  resultado.textContent =
    `Você acertou ${pontos} de ${ilha.perguntas.length} situações e terminou com ${vidas} vida(s)!`;

  opcoes.appendChild(resultado);

  if (proximaIlha) {

    feedback.textContent =
      `Parabéns! Você concluiu a ilha ${nomes[chaveIlha]}! A ilha ${nomes[proximaIlha]} foi desbloqueada.`;

  } else {

    feedback.textContent =
      "Parabéns! Você concluiu todas as ilhas do arquipélago!";

  }

  continuar.hidden = false;

  continuar.textContent = "Voltar ao mapa";

  continuar.onclick = () => {

    window.location.href = "index.html";

  };

}


/* =========================================
   VERIFICAÇÃO DAS PERGUNTAS
========================================= */

Object.entries(ilhas).forEach(([chave, dados]) => {

  if (dados.perguntas.length < 5) {

    console.error(
      `A ilha ${chave} possui menos de 5 perguntas!`
    );

  }

});


/* =========================================
   INICIAR JOGO
========================================= */

atualizarVidas();

mostrarPergunta();