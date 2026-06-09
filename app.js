/* ============================================================
   IAExplica — Portal Interativo de Educação sobre IA
   Lógica e Controle Interativo da Aplicação (Acessibilidade, Abas, Simulador e Quiz)
   ============================================================ */

// Estado global da aplicação
let estado = {
  contraste: false,
  escalaFonte: 1.0,
  quizScores: {
    q1: null,
    q2: null,
    q3: null,
    q4: null,
    q5: null
  }
};

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  carregarEstado();
  configurarAcessibilidade();
  configurarNavegacaoAbas();
  configurarAcordeons();
  configurarSimuladorPerceptron();
  configurarQuiz();
});

// Salvar/Carregar do localStorage
function carregarEstado() {
  const estadoSalvo = localStorage.getItem("ia_explica_estado");
  if (estadoSalvo) {
    estado = JSON.parse(estadoSalvo);
  }
  
  // Aplicar acessibilidade carregada
  document.body.classList.toggle("alto-contraste", estado.contraste);
  document.documentElement.style.setProperty("--font-scale", estado.escalaFonte);
}

function salvarEstado() {
  localStorage.setItem("ia_explica_estado", JSON.stringify(estado));
}

// ---------- Acessibilidade ----------
function configurarAcessibilidade() {
  const btnContraste = document.getElementById("btn-contraste");
  const btnAumentar = document.getElementById("btn-aumentar-fonte");
  const btnDiminuir = document.getElementById("btn-diminuir-fonte");
  const btnReset = document.getElementById("btn-reset-fonte");

  const alternarContraste = () => {
    estado.contraste = !estado.contraste;
    document.body.classList.toggle("alto-contraste", estado.contraste);
    salvarEstado();
  };

  btnContraste.addEventListener("click", alternarContraste);

  btnAumentar.addEventListener("click", () => {
    if (estado.escalaFonte < 1.4) {
      estado.escalaFonte += 0.1;
      document.documentElement.style.setProperty("--font-scale", estado.escalaFonte);
      salvarEstado();
    }
  });

  btnDiminuir.addEventListener("click", () => {
    if (estado.escalaFonte > 0.8) {
      estado.escalaFonte -= 0.1;
      document.documentElement.style.setProperty("--font-scale", estado.escalaFonte);
      salvarEstado();
    }
  });

  btnReset.addEventListener("click", () => {
    estado.escalaFonte = 1.0;
    document.documentElement.style.setProperty("--font-scale", estado.escalaFonte);
    salvarEstado();
  });

  // Atalhos Globais de Teclado
  window.addEventListener("keydown", (e) => {
    // Ctrl + F11: Alternar contraste
    if (e.ctrlKey && e.key === "F11") {
      e.preventDefault();
      alternarContraste();
    }
    // Ctrl + F10: Ir para o menu de navegação
    if (e.ctrlKey && e.key === "F10") {
      e.preventDefault();
      document.getElementById("menu-navegacao").focus();
      const primeiroBotao = document.querySelector(".nav-link");
      if (primeiroBotao) primeiroBotao.focus();
    }
  });
}

// ---------- Navegação de Abas ----------
function configurarNavegacaoAbas() {
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".tab-section");
  const tituloPagina = document.getElementById("titulo-pagina");
  const subtituloPagina = document.getElementById("subtitulo-pagina");

  const cabecalhos = {
    "visao-geral": {
      titulo: "Visão Geral",
      sub: "Portal interativo para introdução a conceitos de Inteligência Artificial."
    },
    "conteudos": {
      titulo: "Conteúdos Acadêmicos",
      sub: "Acompanhamento detalhado da ementa e fundamentação de IA."
    },
    "simulador": {
      titulo: "Simulador de Neurônio",
      sub: "Simulação dinâmica de ativação em redes neurais."
    },
    "quiz": {
      titulo: "Quiz de Fixação",
      sub: "Questões acadêmicas com feedback em tempo real."
    }
  };

  links.forEach(link => {
    link.addEventListener("click", () => {
      const tabId = link.getAttribute("data-tab");

      // Remover classes ativas
      links.forEach(l => {
        l.classList.remove("active");
        l.removeAttribute("aria-current");
      });
      sections.forEach(s => s.classList.remove("active"));

      // Adicionar classes ativas no item clicado
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
      document.getElementById(`tab-${tabId}`).classList.add("active");

      // Atualizar títulos do Header
      tituloPagina.textContent = cabecalhos[tabId].titulo;
      subtituloPagina.textContent = cabecalhos[tabId].sub;

      // Focar a main por acessibilidade
      document.getElementById("conteudo-principal").focus();
    });
  });
}

// ---------- Acordeons de Conteúdo ----------
function configurarAcordeons() {
  const expandables = document.querySelectorAll(".expandable");

  expandables.forEach(item => {
    const btn = item.querySelector(".expandable-header");
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      
      // Fechar outros acordeons abertos
      expandables.forEach(o => {
        o.classList.remove("open");
        o.querySelector(".expandable-header").setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}

// ---------- Simulador de Neurônio (Perceptron) ----------
function configurarSimuladorPerceptron() {
  const rangeX1 = document.getElementById("input-x1");
  const rangeW1 = document.getElementById("input-w1");
  const rangeX2 = document.getElementById("input-x2");
  const rangeW2 = document.getElementById("input-w2");
  const rangeBias = document.getElementById("input-bias");

  const valX1 = document.getElementById("val-x1");
  const valW1 = document.getElementById("val-w1");
  const valX2 = document.getElementById("val-x2");
  const valW2 = document.getElementById("val-w2");
  const valBias = document.getElementById("val-bias");

  const nodeX1 = document.getElementById("node-x1");
  const nodeX2 = document.getElementById("node-x2");
  const nodeSum = document.getElementById("node-sum");
  const nodeOut = document.getElementById("node-out");

  const resultadoCalculo = document.getElementById("resultado-calculo");

  function recalcularPerceptron() {
    const x1 = parseFloat(rangeX1.value);
    const w1 = parseFloat(rangeW1.value);
    const x2 = parseFloat(rangeX2.value);
    const w2 = parseFloat(rangeW2.value);
    const bias = parseFloat(rangeBias.value);

    // Atualizar labels
    valX1.textContent = x1;
    valW1.textContent = w1;
    valX2.textContent = x2;
    valW2.textContent = w2;
    valBias.textContent = bias;

    // Calcular soma ponderada
    const soma = (x1 * w1) + (x2 * w2) + bias;
    const somaFormatada = soma.toFixed(2);
    
    // Função de Ativação (Degrau)
    const saida = soma >= 0 ? 1 : 0;

    // Atualizar visualizações e classes dos neurônios
    nodeX1.style.opacity = Math.abs(x1) > 0 ? "1" : "0.5";
    nodeX2.style.opacity = Math.abs(x2) > 0 ? "1" : "0.5";
    
    if (soma >= 0) {
      nodeSum.style.boxShadow = "0 0 20px #8b5cf6";
      nodeOut.style.boxShadow = "0 0 20px #10b981";
      nodeOut.textContent = "1";
    } else {
      nodeSum.style.boxShadow = "none";
      nodeOut.style.boxShadow = "none";
      nodeOut.textContent = "0";
    }

    // Explicar o cálculo textualmente
    resultadoCalculo.innerHTML = `Soma ponderada = (${x1} × ${w1}) + (${x2} × ${w2}) + (${bias}) = <strong>${somaFormatada}</strong>.<br>` +
      (soma >= 0 
        ? `Como a Soma é maior ou igual a zero (<strong>Soma ≥ 0</strong>), o neurônio atinge o limiar e a saída ativada é <strong>Y = 1</strong>.`
        : `Como a Soma é menor que zero (<strong>Soma < 0</strong>), o neurônio permanece inativo e a saída é <strong>Y = 0</strong>.`);
  }

  // Adicionar escutas
  [rangeX1, rangeW1, rangeX2, rangeW2, rangeBias].forEach(input => {
    input.addEventListener("input", recalcularPerceptron);
  });

  // Cálculo inicial
  recalcularPerceptron();
}

// ---------- Quiz de Fixação ----------
function configurarQuiz() {
  const options = document.querySelectorAll(".quiz-option");
  const scoreText = document.getElementById("quiz-score");
  const btnReset = document.getElementById("btn-reset-quiz");

  function atualizarPontuacao() {
    let acertos = 0;
    let totalRespondido = 0;
    
    Object.keys(estado.quizScores).forEach(qKey => {
      if (estado.quizScores[qKey] !== null) {
        totalRespondido++;
        if (estado.quizScores[qKey] === true) {
          acertos++;
        }
      }
    });

    scoreText.textContent = `${acertos} / 5`;
  }

  options.forEach(option => {
    option.addEventListener("click", () => {
      const questionNum = option.getAttribute("data-question");
      const isCorrect = option.getAttribute("data-correct") === "true";
      const qKey = `q${questionNum}`;

      // Ignorar se já foi respondido
      if (estado.quizScores[qKey] !== null) return;

      const parentQuestion = document.getElementById(qKey);

      // Desabilitar todas as opções desta pergunta
      const siblings = parentQuestion.querySelectorAll(".quiz-option");
      siblings.forEach(s => s.classList.add("disabled"));

      // Salvar resultado no estado
      estado.quizScores[qKey] = isCorrect;
      salvarEstado();

      // Aplicar classes de resposta
      if (isCorrect) {
        option.classList.add("selected-correct");
        parentQuestion.classList.add("answered-correct");
        parentQuestion.querySelector(".quiz-feedback.correct").classList.add("show");
      } else {
        option.classList.add("selected-wrong");
        parentQuestion.classList.add("answered-wrong");
        parentQuestion.querySelector(".quiz-feedback.wrong").classList.add("show");
        
        // Mostrar qual era a correta
        siblings.forEach(s => {
          if (s.getAttribute("data-correct") === "true") {
            s.classList.add("correct-answer");
          }
        });
      }

      atualizarPontuacao();
    });
  });

  // Reiniciar quiz
  btnReset.addEventListener("click", () => {
    estado.quizScores = { q1: null, q2: null, q3: null, q4: null, q5: null };
    salvarEstado();

    options.forEach(o => {
      o.className = "quiz-option"; // Limpar classes
    });

    const questions = document.querySelectorAll(".quiz-question");
    questions.forEach(q => {
      q.className = "quiz-question";
      q.querySelectorAll(".quiz-feedback").forEach(f => f.classList.remove("show"));
    });

    atualizarPontuacao();
  });

  // Aplicar estado salvo inicialmente
  Object.keys(estado.quizScores).forEach(qKey => {
    const isCorrect = estado.quizScores[qKey];
    if (isCorrect !== null) {
      const parentQuestion = document.getElementById(qKey);
      const siblings = parentQuestion.querySelectorAll(".quiz-option");

      siblings.forEach(s => {
        s.classList.add("disabled");
        const optCorrect = s.getAttribute("data-correct") === "true";

        if (optCorrect && isCorrect) {
          s.classList.add("selected-correct");
        } else if (!optCorrect && !isCorrect && s.matches(".quiz-option:focus, .quiz-option:active")) {
          // Fallback visual aproximado
          s.classList.add("selected-wrong");
        }
      });

      if (isCorrect) {
        parentQuestion.classList.add("answered-correct");
        parentQuestion.querySelector(".quiz-feedback.correct").classList.add("show");
      } else {
        parentQuestion.classList.add("answered-wrong");
        parentQuestion.querySelector(".quiz-feedback.wrong").classList.add("show");
        siblings.forEach(s => {
          if (s.getAttribute("data-correct") === "true") {
            s.classList.add("correct-answer");
          }
        });
      }
    }
  });

  atualizarPontuacao();
}
