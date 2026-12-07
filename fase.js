// Conteúdo inicial das ilhas. Você pode editar os textos e acrescentar perguntas.
const ilhas = {
  enem: {
    nome: "Ilha do ENEM", icone: "📝",
    introducao: "Nesta ilha, você vai conhecer o ENEM e tomar decisões sobre a preparação, a prova e o uso da nota para tentar uma vaga no ensino superior.",
    perguntas: [
      { texto: "Você decidiu usar o ENEM como caminho para entrar na universidade. Qual é uma boa primeira atitude?",
        opcoes: [
          { texto: "Conferir o edital e entender as datas, regras e etapas da prova.", correta: true, retorno: "Boa escolha! Consultar as informações oficiais ajuda a evitar perder prazos e entender como funciona a edição." },
          { texto: "Esperar a prova acontecer para descobrir como se inscrever.", correta: false, retorno: "A inscrição acontece antes da prova. É importante acompanhar o cronograma oficial." },
          { texto: "Escolher qualquer data de prova por conta própria.", correta: false, retorno: "As datas e os procedimentos são definidos pela organização do exame. Consulte o edital." }
        ]},
      { texto: "Durante a preparação, você percebe que tem dificuldade em algumas matérias. O que fazer?",
        opcoes: [
          { texto: "Ignorar essas matérias e estudar apenas o que já sabe.", correta: false, retorno: "Revisar somente os assuntos fáceis pode deixar lacunas importantes." },
          { texto: "Organizar um plano de estudos e praticar com questões anteriores.", correta: true, retorno: "Isso mesmo! Planejamento e prática ajudam a identificar dúvidas e acompanhar seu progresso." },
          { texto: "Estudar todo o conteúdo de uma só vez, sem pausas.", correta: false, retorno: "Uma rotina organizada, com pausas, tende a ser mais sustentável." }
        ]},
      { texto: "Depois de receber sua nota, qual deve ser o próximo passo?",
        opcoes: [
          { texto: "Verificar os processos seletivos que aceitam a nota e seus critérios.", correta: true, retorno: "Correto! Cada processo pode ter regras, pesos e prazos próprios." },
          { texto: "Presumir que a nota garante automaticamente uma vaga.", correta: false, retorno: "A nota pode ser usada em processos seletivos, mas não garante aprovação automática." },
          { texto: "Compartilhar sua senha e seus dados de inscrição com outras pessoas.", correta: false, retorno: "Mantenha seus dados de acesso protegidos e consulte os canais oficiais." }
        ]}
    ]
  },
  vestibular: {
    nome: "Ilha do Vestibular", icone: "🎓",
    introducao: "Explore como funcionam os vestibulares, conheça os editais das instituições e escolha como se preparar para o processo seletivo.",
    perguntas: [
      { texto: "Você encontrou um vestibular de uma universidade que gostaria de cursar. O que deve consultar primeiro?",
        opcoes: [
          { texto: "O edital, com regras, conteúdo, datas e etapas.", correta: true, retorno: "Isso mesmo! O edital reúne as informações oficiais do processo." },
          { texto: "Somente comentários de candidatos nas redes sociais.", correta: false, retorno: "Relatos podem ajudar, mas não substituem as informações oficiais." },
          { texto: "A lista de aprovados de anos anteriores e nada mais.", correta: false, retorno: "A lista anterior não informa as regras da edição atual." }
        ]},
      { texto: "Como descobrir quais assuntos serão cobrados?",
        opcoes: [
          { texto: "Consultar o conteúdo programático divulgado pela instituição.", correta: true, retorno: "Correto! O conteúdo programático orienta sua preparação." },
          { texto: "Estudar apenas assuntos escolhidos aleatoriamente.", correta: false, retorno: "É melhor usar o conteúdo indicado no edital como referência." },
          { texto: "Confiar em uma previsão não oficial.", correta: false, retorno: "Previsões não substituem o conteúdo oficial." }
        ]},
      { texto: "Ao finalizar a inscrição, o que é importante fazer?",
        opcoes: [
          { texto: "Guardar o comprovante e acompanhar as próximas publicações.", correta: true, retorno: "Muito bem! Assim você consegue acompanhar as etapas seguintes." },
          { texto: "Apagar todos os dados da inscrição.", correta: false, retorno: "Guarde os comprovantes e informações importantes." },
          { texto: "Deixar de verificar o local da prova.", correta: false, retorno: "Confira as orientações e o local quando forem divulgados." }
        ]}
    ]
  },
  prouni: {
    nome: "Ilha do Prouni", icone: "🎁",
    introducao: "Nesta jornada, você vai conhecer o Prouni, programa que oferece bolsas de estudo em instituições privadas de ensino superior, conforme critérios definidos em edital.",
    perguntas: [
      { texto: "Você quer tentar uma bolsa pelo Prouni. Qual informação precisa conferir?",
        opcoes: [
          { texto: "Os critérios de participação e as regras da edição no edital.", correta: true, retorno: "Correto! Os critérios e procedimentos devem ser conferidos no edital vigente." },
          { texto: "Apenas a localização da instituição.", correta: false, retorno: "A localização é útil, mas não substitui os critérios de participação." },
          { texto: "Uma lista antiga de documentos, sem conferir a edição atual.", correta: false, retorno: "As regras podem mudar. Consulte sempre as orientações atuais." }
        ]},
      { texto: "Ao escolher cursos e instituições, o que é importante observar?",
        opcoes: [
          { texto: "Curso, instituição, modalidade e condições da bolsa.", correta: true, retorno: "Boa! Compare as opções e leia as condições com atenção." },
          { texto: "Somente o nome mais conhecido da instituição.", correta: false, retorno: "Considere também o curso e as condições da bolsa." },
          { texto: "Escolher sem verificar se o curso está disponível.", correta: false, retorno: "Confira as opções disponíveis no processo seletivo." }
        ]},
      { texto: "Onde confirmar as informações da seleção?",
        opcoes: [
          { texto: "Nos canais oficiais do programa.", correta: true, retorno: "Isso mesmo! Use os canais oficiais para conferir resultados e prazos." },
          { texto: "Em mensagens encaminhadas sem fonte.", correta: false, retorno: "Mensagens sem fonte podem conter informações incorretas." },
          { texto: "Em publicações antigas de qualquer página.", correta: false, retorno: "Procure informações atualizadas e oficiais." }
        ]}
    ]
  },
  sisu: {
    nome: "Ilha do Sisu", icone: "💻",
    introducao: "Descubra como o Sisu utiliza resultados do ENEM para selecionar candidatos para vagas em instituições públicas participantes.",
    perguntas: [
      { texto: "Antes de escolher um curso no Sisu, o que é importante verificar?",
        opcoes: [
          { texto: "Instituição, curso, campus, turno e requisitos.", correta: true, retorno: "Muito bem! Esses detalhes fazem diferença na escolha." },
          { texto: "Somente a primeira opção que aparecer.", correta: false, retorno: "Compare as opções e confira os detalhes antes de decidir." },
          { texto: "Apenas a distância entre sua casa e a instituição.", correta: false, retorno: "A localização importa, mas há outros critérios importantes." }
        ]},
      { texto: "A nota de corte aparece durante o processo. Como interpretá-la?",
        opcoes: [
          { texto: "Como uma referência parcial, que pode mudar durante as inscrições.", correta: true, retorno: "Correto! Ela é uma referência e pode variar conforme as inscrições." },
          { texto: "Como garantia definitiva de aprovação.", correta: false, retorno: "A nota de corte parcial não garante a classificação final." },
          { texto: "Como uma nota que nunca se altera.", correta: false, retorno: "Ela pode mudar durante o período de inscrições." }
        ]},
      { texto: "Após o resultado, qual atitude é adequada?",
        opcoes: [
          { texto: "Conferir o resultado e seguir as orientações e prazos da instituição.", correta: true, retorno: "Isso mesmo! Acompanhe as instruções para não perder etapas." },
          { texto: "Aguardar sem consultar nenhuma publicação.", correta: false, retorno: "É importante acompanhar os prazos e comunicados oficiais." },
          { texto: "Considerar que a inscrição já concluiu a matrícula.", correta: false, retorno: "A matrícula pode exigir procedimentos adicionais." }
        ]}
    ]
  },
  pss: {
    nome: "Ilha do PSS", icone: "📋",
    introducao: "Conheça o Processo Seletivo Seriado (PSS): uma forma de seleção que pode distribuir avaliações ao longo de etapas do ensino médio, conforme a instituição.",
    perguntas: [
      { texto: "Sua escola comentou sobre um processo seriado. O que você deve descobrir?",
        opcoes: [
          { texto: "Como as etapas funcionam e quais instituições adotam esse processo.", correta: true, retorno: "Isso mesmo! O formato depende da instituição responsável." },
          { texto: "Que todos os PSS têm exatamente as mesmas regras.", correta: false, retorno: "Cada instituição pode ter seu próprio regulamento." },
          { texto: "Que só é necessário se preocupar no último ano.", correta: false, retorno: "Em processos seriados, etapas anteriores também podem contar." }
        ]},
      { texto: "Como se preparar para uma avaliação de uma etapa?",
        opcoes: [
          { texto: "Consultar o conteúdo e as orientações oficiais daquela etapa.", correta: true, retorno: "Correto! Use as orientações oficiais para organizar os estudos." },
          { texto: "Ignorar as etapas anteriores.", correta: false, retorno: "Confira como cada etapa compõe o processo seletivo." },
          { texto: "Estudar sem saber o que será avaliado.", correta: false, retorno: "Conhecer o conteúdo previsto ajuda a direcionar a preparação." }
        ]},
      { texto: "O que fazer depois de realizar uma etapa?",
        opcoes: [
          { texto: "Acompanhar os resultados e guardar as informações do processo.", correta: true, retorno: "Muito bem! Acompanhe os comunicados e mantenha seus registros." },
          { texto: "Presumir que já foi aprovado no curso.", correta: false, retorno: "A aprovação depende das regras e do conjunto de etapas." },
          { texto: "Deixar de acompanhar as próximas etapas.", correta: false, retorno: "Fique atento ao calendário das próximas fases." }
        ]}
    ]
  },
  parana: {
    nome: "Ilha da Prova Paraná Mais", icone: "🇧🇷",
    introducao: "Nesta ilha, você vai explorar a Prova Paraná Mais e entender como acompanhar as orientações, os resultados e as possibilidades relacionadas ao acesso ao ensino superior no Paraná.",
    perguntas: [
      { texto: "Você quer entender como participar da Prova Paraná Mais. Onde procurar as orientações?",
        opcoes: [
          { texto: "Nos comunicados e canais oficiais da educação do Paraná.", correta: true, retorno: "Correto! Consulte as orientações oficiais e atualizadas." },
          { texto: "Em informações antigas sem verificar a edição.", correta: false, retorno: "Confira sempre se a informação corresponde à edição atual." },
          { texto: "Somente em comentários de redes sociais.", correta: false, retorno: "Comentários não substituem as orientações oficiais." }
        ]},
      { texto: "Antes da avaliação, qual atitude ajuda a se organizar?",
        opcoes: [
          { texto: "Conferir as orientações, datas e conteúdos divulgados.", correta: true, retorno: "Muito bem! Organização começa pela leitura das orientações." },
          { texto: "Não verificar o calendário.", correta: false, retorno: "Acompanhe as datas para não perder informações importantes." },
          { texto: "Confiar apenas em informações repassadas informalmente.", correta: false, retorno: "Confirme as informações nos canais oficiais." }
        ]},
      { texto: "Depois da avaliação, o que fazer?",
        opcoes: [
          { texto: "Acompanhar a divulgação dos resultados e as orientações seguintes.", correta: true, retorno: "Isso mesmo! Verifique os resultados e os próximos passos." },
          { texto: "Assumir que a participação garante uma vaga.", correta: false, retorno: "A participação não significa aprovação automática." },
          { texto: "Ignorar os comunicados posteriores.", correta: false, retorno: "Os comunicados podem trazer etapas e prazos importantes." }
        ]}
    ]
  }
};

const parametros = new URLSearchParams(window.location.search);
const chaveIlha = parametros.get("ilha") || "enem";
const ilha = ilhas[chaveIlha] || ilhas.enem;

const titulo = document.getElementById("titulo-ilha");
const icone = document.getElementById("icone-ilha");
const introducao = document.getElementById("introducao-ilha");
const pergunta = document.getElementById("pergunta");
const opcoes = document.getElementById("opcoes");
const feedback = document.getElementById("feedback");
const continuar = document.getElementById("continuar");
const contador = document.getElementById("contador-pergunta");
const progresso = document.getElementById("progresso");

let etapaAtual = 0;
let pontos = 0;
let respondeu = false;

titulo.textContent = ilha.nome;
icone.textContent = ilha.icone;
introducao.textContent = ilha.introducao;

function mostrarPergunta() {
  respondeu = false;
  const etapa = ilha.perguntas[etapaAtual];
  contador.textContent = `Etapa ${etapaAtual + 1} de ${ilha.perguntas.length}`;
  progresso.style.width = `${(etapaAtual / ilha.perguntas.length) * 100}%`;
  pergunta.textContent = etapa.texto;
  feedback.textContent = "";
  opcoes.innerHTML = "";
  continuar.hidden = true;

  etapa.opcoes.forEach((opcao) => {
    const botao = document.createElement("button");
    botao.className = "opcao";
    botao.type = "button";
    botao.textContent = opcao.texto;
    botao.addEventListener("click", () => selecionarOpcao(botao, opcao));
    opcoes.appendChild(botao);
  });
}

function selecionarOpcao(botaoSelecionado, opcaoEscolhida) {
  if (respondeu) return;
  respondeu = true;

  const botoes = [...opcoes.querySelectorAll("button")];
  botoes.forEach((botao) => {
    botao.disabled = true;
    const dado = ilha.perguntas[etapaAtual].opcoes.find(item => item.texto === botao.textContent);
    if (dado.correta) botao.classList.add("correta");
  });

  if (opcaoEscolhida.correta) {
    pontos++;
    feedback.textContent = "✓ " + opcaoEscolhida.retorno;
  } else {
    botaoSelecionado.classList.add("incorreta");
    feedback.textContent = opcaoEscolhida.retorno;
  }
  botaoSelecionado.classList.add("selecionada");
  continuar.hidden = false;
  continuar.textContent = etapaAtual === ilha.perguntas.length - 1 ? "Ver resultado →" : "Próxima situação →";
}

continuar.addEventListener("click", () => {
  etapaAtual++;
  if (etapaAtual < ilha.perguntas.length) {
    mostrarPergunta();
  } else {
    mostrarResultado();
  }
});

function mostrarResultado() {
  contador.textContent = "Jornada concluída";
  progresso.style.width = "100%";
  pergunta.textContent = `Você concluiu a primeira jornada da ${ilha.nome}!`;
  opcoes.innerHTML = "";

  // Registra a conclusão para liberar a próxima ilha na sequência.
  const chaveProgresso = "arquipelagoIlhasConcluidas";
  let concluidas = [];
  try {
    concluidas = JSON.parse(localStorage.getItem(chaveProgresso)) || [];
  } catch {
    concluidas = [];
  }

  if (!concluidas.includes(chaveIlha)) {
    concluidas.push(chaveIlha);
    localStorage.setItem(chaveProgresso, JSON.stringify(concluidas));
  }

  const sequencia = ["enem", "sisu", "prouni", "vestibular", "pss", "parana"];
  const indiceAtual = sequencia.indexOf(chaveIlha);
  const proximaIlha = sequencia[indiceAtual + 1];

  const resultado = document.createElement("p");
  resultado.className = "feedback";
  resultado.textContent = `Você acertou ${pontos} de ${ilha.perguntas.length} situações.`;
  opcoes.appendChild(resultado);

  if (proximaIlha) {
    const nomes = {
      sisu: "Sisu", prouni: "Prouni", vestibular: "Vestibular",
      pss: "PSS", parana: "Prova Paraná Mais"
    };
    feedback.textContent = `Ilha concluída! A ilha ${nomes[proximaIlha]} foi desbloqueada.`;
  } else {
    feedback.textContent = "Parabéns! Você concluiu todas as ilhas do arquipélago!";
  }

  continuar.textContent = "Voltar ao mapa";
  continuar.hidden = false;
  continuar.onclick = () => window.location.href = "index.html";
}

mostrarPergunta();
