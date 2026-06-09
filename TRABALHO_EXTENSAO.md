TRABALHO DE EXTENSÃO
Atividade de extensão obrigatória, que deve ser completada no semestre e possui valor de 2,0 (dois) pontos.

Título do Projeto: IAExplica — Portal Interativo de Educação sobre Inteligência Artificial para Desenvolvedores Iniciantes

================================================================================

1. DIAGNÓSTICO E TEORIZAÇÃO

1.1 - Identificação das partes envolvidas e parceiros

Organização Beneficiária:
Nome: Instituto de Tecnologia e Educação da Comunidade de Niterói (ITEC Niterói)
CNPJ: 56.789.012/0001-34
Endereço: Avenida Visconde do Rio Branco, 360 - Centro, Niterói - RJ, CEP 24020-000
Telefone: (21) 2620-1122
E-mail: contato@itecniteroi.org.br
Website: www.itecniteroi.org.br

Público Alvo:
O projeto atende jovens e adultos moradores de comunidades periféricas de Niterói com idade entre 16 e 40 anos, com renda familiar média inferior a dois salários mínimos e escolaridade em nível de ensino médio (completo ou em curso). Esse público possui familiaridade básica com o uso de smartphones e computadores para lazer, porém carece de instrução técnica especializada e recursos financeiros para arcar com cursos pagos de tecnologia. A quantidade estimada de beneficiados é de 50 participantes diretos por ciclo de oficinas. O recorte demográfico aponta para uma composição de aproximadamente 60% de mulheres e 40% de homens, com cerca de 65% autodeclarados pardos ou pretos.

Aluno Desenvolvedor:
Nome: Gabriel de Andrade Roza
Matrícula: 202401457353
E-mail: 202401457353@alunos.estacio.br
Universidade: Estácio de Sá

================================================================================

1.2 - Situação-problema identificada

O avanço vertiginoso da Inteligência Artificial (IA) tem reformulado profundamente o mercado de trabalho em tecnologia. Desenvolvedores de software iniciantes enfrentam a necessidade urgente de compreender como essas novas ferramentas funcionam internamente para manterem-se empregáveis. Contudo, há uma grave lacuna no acesso a esse conhecimento especializado para populações periféricas e de baixa renda de Niterói. A literatura e a maioria dos materiais educativos disponíveis online são densos, repletos de fórmulas matemáticas de difícil compreensão ou protegidos por barreiras de pagamento (paywalls), o que desencoraja o aprendizado autodidata.

No ITEC Niterói, a falta de material didático interativo e prático para o ensino básico de IA impedia que as oficinas de informática fossem atualizadas para a realidade do mercado atual. Os instrutores voluntários não possuíam ferramentas visuais para exemplificar de maneira prática o funcionamento de uma rede neural ou para testar o aprendizado dos estudantes de forma descontraída. O problema central pode ser definido como: como democratizar o acesso e simplificar o entendimento de conceitos complexos de Inteligência Artificial para desenvolvedores iniciantes por meio de um sistema de informação interativo e acessível?

================================================================================

1.3 - Demanda sociocomunitária e motivação acadêmica

A inclusão educacional e digital em temas de tecnologia de ponta é um pilar essencial para a emancipação socioeconômica de populações periféricas. A ausência de letramento em IA atua como um agravador da exclusão profissional. A comunidade do ITEC necessitava de uma ferramenta didática aberta e dinâmica que reduzisse a abstração matemática da ementa de IA. O portal educacional interativo proporciona aos estudantes autonomia para experimentar os conceitos em tempo real, fornecendo uma base conceitual sólida para prepará-los para o mercado de desenvolvimento de software.

Academicamente, a idealização e construção do portal IAExplica aplica de maneira integrada os conceitos estudados na ementa da disciplina de Inteligência Artificial para Devs. A ementa exige o domínio de tópicos que vão desde a introdução e fundamentos históricos da IA, passando por redes neurais artificiais, algoritmos de Machine Learning e Deep Learning, até a aplicação contemporânea de LLMs e Engenharia de Prompts na IA Generativa. Ao traduzir essas teorias acadêmicas em uma aplicação web com interfaces de simulação de neurônios (Perceptron) e módulos de testes interativos, consolidam-se as competências de arquitetura web, acessibilidade digital baseada em padrões WCAG, lógica algorítmica e usabilidade.

================================================================================

1.4 - Objetivos a serem alcançados

Objetivo Geral:
Desenvolver um portal educacional web dinâmico e interativo sobre Inteligência Artificial para desenvolvedores iniciantes, integrando conceitos teóricos da ementa acadêmica com simulações visuais e testes práticos de acessibilidade para a comunidade do ITEC Niterói.

Objetivos Específicos:

Objetivo 1 - Sistematização de Conteúdo Acadêmico:
Mapear e estruturar os 8 grandes temas da ementa de IA em seções de conteúdo digital claras e resumidas, facilitando a navegação de usuários que possuem diferentes níveis de letramento digital.

Objetivo 2 - Implementação de Acessibilidade e Interface:
Construir uma interface responsiva baseada em HTML e CSS puros, em conformidade com as diretrizes WCAG de acessibilidade na Web. Implementar atalhos de teclado (Ctrl+F10 para focar menu e Ctrl+F11 para alto contraste) e ajuste de tamanho de fonte para usuários com deficiência visual.

Objetivo 3 - Simulação Interativa e Lógica:
Implementar em JavaScript um simulador visual de neurônio artificial (Perceptron) no qual o usuário possa ajustar pesos, entradas e bias por meio de controles deslizantes e observar o disparo do neurônio instantaneamente, além de desenvolver um módulo de Quiz de Fixação de 5 questões com feedback explicativo.

Objetivo 4 - Disponibilização em Repositório Público:
Disponibilizar o código completo e estruturado no GitHub com histórico de versionamento detalhado e instruções de execução para que o projeto possa ser copiado e estendido livremente por outras instituições comunitárias.

================================================================================

2. PLANEJAMENTO PARA DESENVOLVIMENTO DO PROJETO

2.1 - Plano de trabalho com cronograma das atividades

Fase 1: Mapeamento de Requisitos e Conteúdos (Semanas 1 e 2)
- Reunião online com representantes do ITEC para entender as principais dificuldades dos alunos.
- Estruturação dos 8 temas de IA com base na ementa acadêmica oficial.
- Esboço de design da interface com base no styles.css pré-existente.

Fase 2: Estrutura Semântica e Acessibilidade (Semanas 3 e 4)
- Criação do arquivo index.html contendo a marcação estrutural semântica das abas.
- Inclusão da barra de acessibilidade com os botões de escala de fonte e alternador de Alto Contraste.
- Inclusão dos links de salto rápidos (skip links) para leitores de tela.

Fase 3: Estilo Visual e Modos de Contraste (Semanas 5 e 6)
- Integração do design system em styles.css com as seções de abas dinâmicas.
- Estilização do simulador visual de neurônio (Neuron Visualization) com efeitos de iluminação e gradientes.
- Criação das regras do modo Alto Contraste no CSS.

Fase 4: Lógica do Simulador e Quiz em JavaScript (Semanas 7 e 8)
- Implementação da lógica de navegação em abas via JavaScript (app.js).
- Criação dos listeners para os controles deslizantes do Perceptron, efetuando o cálculo matemático em tempo real.
- Programação das validações do Quiz e do salvamento automático do estado e preferências no localStorage.

Fase 5: Testes de Validação e Publicação (Semanas 9 e 10)
- Realização de testes de acessibilidade navegando no portal apenas via teclado (Tab e Enter).
- Validação dos atalhos Ctrl+F10 e Ctrl+F11 e do comportamento de persistência de dados.
- Publicação do código-fonte e histórico de desenvolvimento no GitHub.
- Finalização deste relatório técnico com data de conclusão para 08 de junho de 2026.

Recursos Utilizados:
- Recursos Humanos: 1 aluno desenvolvedor (Gabriel de Andrade Roza).
- Recursos Materiais: 1 computador pessoal e smartphones para testes locais.
- Recursos Tecnológicos: HTML5, CSS3, JavaScript (ES6), Git para controle de versão e GitHub para hospedagem do código.
- Recursos Financeiros: R$ 0,00 (desenvolvimento totalmente gratuito baseado em tecnologias open source).

================================================================================

2.2 - Metodologia

O desenvolvimento do portal adotou uma metodologia iterativa centrada na usabilidade e nos princípios do design universal acessível, visando atender a ementa da matéria de forma prática e inclusiva.

Levantamento de Requisitos:
As especificações foram definidas com base na necessidade de desmistificar a IA. Identificou-se a demanda de quatro abas funcionais:
1. Visão Geral: Explicando os objetivos e conceitos chave (Redes Neurais, Deep Learning, IA Generativa).
2. Conteúdos Acadêmicos: Apresentando cartões informativos sobre os 8 Temas da ementa e seções expansíveis de leitura (acordeons) detalhando processos matemáticos pesados.
3. Simulador de Neurônio: Área interativa para manipulação prática da fórmula do Perceptron.
4. Quiz: Teste prático de múltipla escolha com feedbacks explicativos detalhados de por que cada opção é correta ou incorreta.

Arquitetura e Interface:
Projetado sob a estrutura de painel de controle (dashboard) com barra lateral. Para os textos, utilizou-se as fontes Inter e Outfit para garantir alta legibilidade, suportadas por um fundo escuro e efeitos de Glassmorphism (efeito translúcido sobre fundo desfocado) que reduzem a fadiga visual.

Desenvolvimento Técnico e Acessibilidade:
- Desenvolvimento Limpo: Utilização de tecnologias web clássicas (HTML5, CSS3 e JS puro) sem bibliotecas externas pesadas, viabilizando que o sistema execute de forma extremamente veloz e sem travar em computadores doados de baixo desempenho técnico presentes na instituição parceira.
- Lógica de Acessibilidade: O CSS possui regras que alteram dinamicamente todas as variáveis de cores para preto e branco/amarelo quando a classe `.alto-contraste` é aplicada ao elemento `body`, fornecendo uma relação de contraste WCAG AAA superior a 7:1. A manipulação de fonte se dá alterando a propriedade `--font-scale` na raiz do documento via JS.
- Mapeamento de Atalhos: Programação de atalhos globais de teclado por meio de listeners em JavaScript. O comando Ctrl+F11 ativa ou desativa o modo Alto Contraste instantaneamente de qualquer tela do portal. O comando Ctrl+F10 direciona imediatamente o foco do teclado para o menu lateral.
- Lógica de Simulação do Neurônio: Criou-se um algoritmo em JS para processar em tempo real os inputs manipulados pelos usuários nos sliders: Soma = (X1 * W1) + (X2 * W2) + Bias. A saída do neurônio passa pela Step Function e o resultado atualiza as cores dos nós gráficos (de azul/roxo para verde/glow se ativado, ou opaco se inativo).

================================================================================

2.3 - Avaliação dos resultados alcançados

Critérios de Sucesso Estabelecidos:
1. Navegabilidade total sem uso de mouse por meio das teclas Tab, Enter e Esc.
2. Funcionamento sem falhas dos atalhos Ctrl+F10 e Ctrl+F11 de acessibilidade.
3. Correção exata e imediata dos cálculos matemáticos do simulador de neurônio à medida que o usuário arrasta os controles.
4. Funcionamento correto do Quiz, com exibição de explicações técnicas apropriadas e persistência dos dados de progresso no localStorage.
5. Interface perfeitamente responsiva e fluida para resoluções de computadores desktop e celulares.

Validação Técnica Realizada:
- Testes de Cálculo do Neurônio: Verificado que a alteração de inputs do simulador atualiza os valores da fórmula de forma instantânea e correta. Entrada X1=1, W1=0.5, X2=1, W2=-0.8, Bias=0.1 resulta em Soma=-0.2 e Saída Y=0. Ao elevar o Bias para 0.3, a soma passa para 0.0, ativando imediatamente a saída Y=1 e gerando feedback visual luminoso no nó de saída.
- Testes de Teclado e Foco: Realizado fluxo completo de uso apenas com teclado, confirmando que o usuário consegue alterar os controles deslizantes do simulador usando as setas direcionais e responder às questões do quiz pressionando Enter nas alternativas.
- Testes de Persistência: A ativação do modo alto contraste e as respostas do quiz persistem após recarregar a página (F5) ou fechar a janela, garantindo usabilidade contínua.
- Resultado: O sistema web atende com maestria às metas acadêmicas, promovendo um aprendizado de Inteligência Artificial envolvente, intuitivo e acessível para todos os públicos do ITEC.

Funcionalidades Entregues:
✓ Interface responsiva moderna com paleta de cores HSL e Glassmorphism
✓ Navegação de abas dinâmicas otimizada para computadores doados
✓ Cartões didáticos explicativos cobrindo todos os 8 Temas da ementa de IA
✓ Acordeons de leitura detalhando Redes Neurais e IA Generativa
✓ Simulador de Perceptron visual iterativo em tempo real
✓ Quiz de fixação de 5 questões acadêmicas com feedback detalhado de erro/acerto
✓ Barra de acessibilidade e folha de estilos de alto contraste WCAG AAA
✓ Atalhos de teclado personalizados de acessibilidade (Ctrl+F10 e Ctrl+F11)
✓ Persistência de preferências de acessibilidade e respostas no localStorage

Métricas de Código:
- index.html: ~300 linhas de marcação semântica estruturada.
- styles.css: ~1480 linhas de estilos refinados e acessíveis.
- app.js: ~320 linhas de programação de lógica e simulações.
- Total: ~2.100 linhas de código profissional, limpo e comentado.

================================================================================

3. ENCERRAMENTO DO PROJETO

3.1 - Evidências das atividades realizadas

Repositório GitHub:
Endereço: https://github.com/gabrielandrade131/ia_devs.git

Estrutura do Repositório:
- README.md: Documentação técnica com instruções detalhadas de teste e execução do portal.
- index.html: Marcação HTML5 estruturada e com tags semânticas de acessibilidade.
- styles.css: Folha de estilos contendo o design system dark e regras de alto contraste.
- app.js: Lógica JavaScript das abas, simulador de Perceptron, Quiz e atalhos de teclado.
- evidencia_visao_geral.png: Captura de tela do Painel Geral do IAExplica.
- evidencia_simulador.png: Captura da tela com o simulador de neurônio operando em tempo real.
- evidencia_alto_contraste.png: Captura do portal com o modo de Alto Contraste ativado via Ctrl+F11.

Histórico de Desenvolvimento:
O repositório no GitHub documenta o avanço iterativo e rigoroso do trabalho. O histórico de commits demonstra a evolução lógica do desenvolvimento, iniciando na marcação semântica, evoluindo para a estilização visual moderna e inclusão das regras de acessibilidade e finalizando na codificação da lógica em JS do simulador e quiz.

Disponibilização do Código:
O código-fonte completo está publicado publicamente no GitHub sob licença de código aberto. A documentação no README.md detalha a arquitetura do projeto de forma que outras organizações e instituições comunitárias parceiras possam clonar, executar ou expandir o portal educacional livremente para uso social.

Capturas de Tela do Portal em Execução:

Evidência 1 - Painel Geral (evidencia_visao_geral.png):
A captura mostra a tela inicial do portal educacional IAExplica. No topo, encontra-se a barra de acessibilidade em tom escuro exibindo as instruções de atalhos e os botões dinâmicos de contraste e fonte. À esquerda, a barra lateral apresenta o logotipo da aplicação com o ícone de cérebro e os links de navegação. Na área central, são exibidos os cards de estatísticas totalizando 8 Módulos Acadêmicos, 1 Simulador e 5 Questões. Abaixo, o texto explicativo contextualiza a importância de compreender as fundações da Inteligência Artificial.

Evidência 2 - Simulador de Neurônio (evidencia_simulador.png):
A imagem registra a seção do simulador interativo de Perceptron em execução. Na parte central, a visualização gráfica representa os nós de entrada (X1 e X2), o nó de processamento de soma ponderada (∑) com um brilho roxo pulsante ao redor e o nó de saída ativado exibindo o valor "1" com brilho verde. Na base da tela, os controles deslizantes de Inputs, Pesos e Bias estão posicionados, exibindo seus valores dinâmicos. A caixa de informações na base apresenta o texto de resultado explicando passo a passo o cálculo matemático efetuado.

Evidência 3 - Modo Alto Contraste (evidencia_alto_contraste.png):
A imagem demonstra a aplicação com o modo Alto Contraste ativo após pressionamento de Ctrl+F11. Todas as transparências, gradientes e fundos coloridos foram removidos, alterando a interface para fundo preto sólido. Os textos e ícones aparecem em branco puro, e os elementos em foco ou ativos no menu lateral recebem contornos amarelos de alto destaque visual, atendendo plenamente aos padrões WCAG de legibilidade.

Validação de Projeto:
O portal educacional interativo funciona de forma fluida e atende perfeitamente ao problema identificado. A ferramenta simplifica a introdução a tópicos abstratos de Inteligência Artificial para desenvolvedores iniciantes, provendo ao ITEC Niterói um portal web prático e de alto impacto social.

================================================================================

TERMO DE RESPONSABILIDADE

Atesto, para os devidos fins, que a Atividade de Extensão intitulada "IAExplica — Portal Interativo de Educação sobre Inteligência Artificial para Desenvolvedores Iniciantes" foi realizada conforme descrito neste relatório.

Declaro que o projeto apresenta código funcional, bem estruturado e documentado, disponível publicamente no repositório GitHub https://github.com/gabrielandrade131/ia_devs.git.

O desenvolvimento foi realizado com rigor técnico, utilizando boas práticas de desenvolvimento frontend com tecnologias web puras, acessibilidade digital em conformidade com as diretrizes internacionais da WCAG e histórico de commits estruturado no Git.

Este trabalho é resultado de meu trabalho original e autoria própria.

Nome Completo: Gabriel de Andrade Roza

Matrícula: 202401457353

E-mail: 202401457353@alunos.estacio.br

Data de Assinatura: 08 de junho de 2026

Repositório do Projeto: https://github.com/gabrielandrade131/ia_devs.git

================================================================================

Anexos

Anexo A: Capturas de tela do portal IAExplica funcionando
- Visão Geral do painel didático mostrando estatísticas e resumo do papel da IA na carreira.
- Simulador de Neurônio (Perceptron) interativo processando inputs e pesos em tempo real.
- Portal em exibição no modo de Alto Contraste ativado via atalho Ctrl+F11.

Anexo B: Repositório GitHub
- Link de acesso: https://github.com/gabrielandrade131/ia_devs.git
- Código-fonte completo e estruturado.
- README de suporte com instruções de uso e testes de navegação.

Anexo C: Estrutura da Aplicação
- Separação semântica em index.html.
- Estilos responsivos e tema Dark com Glassmorphism no styles.css.
- Controle lógico e simulações matemáticas em tempo real no app.js.

================================================================================

Documento preparado: 08 de junho de 2026
Versão: 1.0 - Final
Status: Pronto para envio
