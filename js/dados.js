/*
  Dados da trilha. Para personalizar, edite só este arquivo.
  AUTOR: o nome que aparece no topo e no certificado (deixe "" para não mostrar).
  Etapa: n, id, s (nome curto do mapa), t (título), q (quando), ini, g (objetivo), p (projeto), pt (nome do projeto),
  tags (o que o projeto usa), pre, ex (extras opcionais), gh (link do projeto) e c (cursos).
  Curso: id, t, full (nome no certificado), i (quem publicou), h (horas de vídeo), u (link das aulas),
  l (aulas), k (temas do certificado), x (nota), d (descrição curta), nv (nível: 1 iniciante, 2 intermediário,
  3 avançado), sig (texto da capa) e m (desenho da capa: code, py, db, term, chat, vec, curve, dist, search, nn,
  scatter, gpt, tok, rag, gauge, pipe, box, chip, agent).
  Horas: h é a duração aproximada dos vídeos.
*/
const AUTOR = "";
const PERIODO = "de janeiro a dezembro de 2027";

const TRILHA = [
 {
  "n": 1,
  "id": "harvard",
  "s": "Computação",
  "t": "Computação e programação",
  "q": "janeiro e fevereiro de 2027",
  "ini": "2027-01",
  "g": "Entender como um computador funciona, programar em Python e consultar bancos de dados com SQL.",
  "p": "Um programa em Python que lê um banco SQLite com dados públicos e responde 10 perguntas com SQL.",
  "pre": "Nenhum. Só saber usar o computador.",
  "gh": "",
  "c": [
   {
    "id": "cs50x",
    "t": "CS50x em Português",
    "full": "CS50x em Português: Introdução à Ciência da Computação",
    "i": "Harvard (CS50)",
    "h": 26,
    "u": "https://www.youtube.com/playlist?list=PLXSX209johrU",
    "l": [
     "Aula 0: Scratch",
     "Aula 1: C",
     "Aula 2: Arrays",
     "Aula 3: Algoritmos",
     "Aula 4: Memória",
     "Aula 5: Estruturas de dados",
     "Aula 6: Python",
     "Aula 7: SQL",
     "Aula 8: HTML, CSS e JavaScript",
     "Aula 9: Flask",
     "Aula 10",
     "Aula 11",
     "Aula 12"
    ],
    "k": [
     "Scratch e lógica",
     "Linguagem C",
     "Algoritmos",
     "Memória",
     "Estruturas de dados",
     "Python",
     "SQL",
     "Web com HTML, CSS, JavaScript e Flask",
     "Inteligência artificial"
    ],
    "x": "As últimas aulas da playlist trazem IA e o encerramento do curso. ",
    "nv": 1,
    "sig": "CS50x",
    "m": "code",
    "d": "O curso de introdução à computação mais famoso de Harvard, em português. Vai do Scratch à linguagem C, passando por algoritmos, memória, estruturas de dados, Python, SQL e web."
   },
   {
    "id": "cs50p",
    "t": "CS50P, Introdução à Programação com Python",
    "full": "CS50P: Introdução à Programação com Python",
    "i": "Harvard (CS50)",
    "h": 16,
    "u": "https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V",
    "l": [
     "Aula 0: Funções e variáveis",
     "Aula 1: Condicionais",
     "Aula 2: Laços",
     "Aula 3: Exceções",
     "Aula 4: Bibliotecas",
     "Aula 5: Testes unitários",
     "Aula 6: Arquivos (File I/O)",
     "Aula 7: Expressões regulares",
     "Aula 8: Programação orientada a objetos",
     "Aula 9: Et cetera"
    ],
    "x": "Playlist oficial do canal CS50, com 11 vídeos: a introdução e as aulas 0 a 9. Em inglês, com legenda traduzida automaticamente para português: Configurações, Legendas, Traduzir automaticamente, Português.",
    "nv": 1,
    "sig": "CS50P",
    "m": "py",
    "d": "Python do zero: funções, condicionais, laços, exceções, bibliotecas, testes, arquivos, expressões regulares e orientação a objetos, com exercícios a cada aula."
   },
   {
    "id": "cs50sql",
    "t": "CS50 SQL, Introdução a Bancos de Dados com SQL",
    "full": "CS50 SQL: Introdução a Bancos de Dados com SQL",
    "i": "Harvard (CS50)",
    "h": 11,
    "u": "https://www.youtube.com/playlist?list=PLhQjrBD2T382v1MBjNOhPu9SiJ1fsD4C0",
    "l": [
     "Introdução",
     "Aula 0: Consultas",
     "Aula 1: Relacionando tabelas",
     "Aula 2: Desenhando um banco",
     "Aula 3: Escrevendo dados",
     "Aula 4: Views",
     "Aula 5: Otimizando",
     "Aula 6: Escalando"
    ],
    "x": "Playlist oficial do canal CS50, gravada em 2023, em inglês. Dá para assistir com a legenda traduzida: Configurações, Legendas, Traduzir automaticamente, Português.",
    "nv": 1,
    "sig": "CS50 SQL",
    "m": "db",
    "d": "Bancos de dados com SQL: consultas, relacionar tabelas, desenhar um banco, escrever dados, views, índices para deixar rápido e como escalar."
   },
   {
    "id": "missing",
    "t": "The Missing Semester (2026)",
    "full": "The Missing Semester: ferramentas do dia a dia do programador",
    "i": "MIT",
    "h": 9,
    "u": "https://www.youtube.com/playlist?list=PLyzOVJj3bHQunmnnTXrNbZnBaCA-ieK4L",
    "l": [
     "Visão geral e introdução ao shell",
     "Ambiente de linha de comando",
     "Ambiente de desenvolvimento e ferramentas",
     "Depuração e profiling",
     "Controle de versão e Git",
     "Empacotar e entregar código",
     "Programação com agentes de IA",
     "Além do código",
     "Qualidade de código"
    ],
    "nv": 1,
    "sig": "Missing Semester",
    "m": "term",
    "d": "As ferramentas do dia a dia que as faculdades não ensinam: terminal, editor, Git, depuração, empacotar código e programar com agentes de IA."
   },
   {
    "id": "howuse",
    "t": "How I use LLMs",
    "full": "How I use LLMs: como usar LLMs no dia a dia",
    "i": "Andrej Karpathy",
    "h": 2,
    "u": "https://www.youtube.com/watch?v=EWvNQjAaOHw",
    "l": [
     "Parte 1: conversar e escolher o modelo",
     "Parte 2: modelos de raciocínio",
     "Parte 3: busca e pesquisa profunda",
     "Parte 4: documentos e interpretador de código",
     "Parte 5: análise de dados e artefatos",
     "Parte 6: voz, imagem e vídeo",
     "Parte 7: memória, instruções e assistentes personalizados"
    ],
    "k": [
     "Escolha de modelo",
     "Modelos de raciocínio",
     "Busca e pesquisa",
     "Documentos",
     "Interpretador de código e análise de dados"
    ],
    "x": "Assista pensando em como usar cada recurso para estudar e trabalhar melhor.",
    "nv": 1,
    "sig": "How I use LLMs",
    "m": "chat",
    "d": "Um tour prático pelos assistentes de IA de hoje: escolher o modelo, raciocínio, busca, documentos, análise de dados, voz, imagem e memória."
   }
  ],
  "pt": "Perguntas respondidas com SQL",
  "tags": [
   "Python",
   "SQL",
   "SQLite",
   "Git"
  ]
 },
 {
  "n": 2,
  "id": "mat",
  "s": "Matemática",
  "t": "Matemática para IA",
  "q": "março de 2027",
  "ini": "2027-03",
  "g": "Entender vetores, matrizes, derivadas e probabilidade, a matemática que faz um modelo aprender.",
  "p": "Um notebook que treina uma regressão linear do zero com NumPy, usando o gradiente.",
  "pre": "A matemática do ensino médio e o Python da etapa 1.",
  "gh": "",
  "c": [
   {
    "id": "linalg",
    "t": "Essence of Linear Algebra",
    "full": "Essência da Álgebra Linear",
    "i": "3Blue1Brown",
    "h": 4,
    "u": "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab",
    "l": [
     "Vetores",
     "Combinações lineares, span e bases",
     "Transformações lineares e matrizes",
     "Multiplicação de matrizes como composição",
     "Transformações lineares em 3D",
     "O determinante",
     "Matriz inversa, posto e espaço nulo",
     "Matrizes não quadradas",
     "Produto escalar e dualidade",
     "Produto vetorial",
     "Produto vetorial pela transformação linear",
     "Regra de Cramer",
     "Mudança de base",
     "Autovetores e autovalores",
     "Um atalho para calcular autovalores",
     "Espaços vetoriais abstratos"
    ],
    "x": "Assista cada vídeo duas vezes: uma para entender e outra para refazer no papel.",
    "nv": 1,
    "sig": "Álgebra Linear",
    "m": "vec",
    "d": "Álgebra linear com animações: vetores, matrizes como transformações do espaço, determinante, inversa, produto escalar, mudança de base e autovetores."
   },
   {
    "id": "calc",
    "t": "Essence of Calculus",
    "full": "Essência do Cálculo",
    "i": "3Blue1Brown",
    "h": 3,
    "u": "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr",
    "l": [
     "A essência do cálculo",
     "O paradoxo da derivada",
     "Fórmulas de derivada pela geometria",
     "Regra da cadeia e do produto",
     "O que o número e tem de especial",
     "Derivação implícita",
     "Limites e regra de L'Hôpital",
     "Integração e o teorema fundamental",
     "O que a área tem a ver com a inclinação",
     "Derivadas de ordem superior",
     "Séries de Taylor",
     "Vídeo 12 da playlist"
    ],
    "x": "A série não chega a derivadas parciais, e o CS229 precisa delas. Veja esse ponto na Khan Academy em português, em cálculo multivariável, antes da etapa 3.",
    "nv": 1,
    "sig": "Cálculo",
    "m": "curve",
    "d": "Cálculo visual: derivadas, regra da cadeia, o número e, limites, integrais e séries de Taylor, entendendo a geometria antes das fórmulas."
   },
   {
    "id": "prob",
    "t": "Probabilidade em dois vídeos",
    "full": "Probabilidade: teorema de Bayes e teorema central do limite",
    "i": "3Blue1Brown",
    "h": 1,
    "u": "https://www.youtube.com/watch?v=HZGCoVF3YvM",
    "l": [
     "Teorema de Bayes, a geometria de mudar de opinião",
     "O que é o teorema central do limite"
    ],
    "k": [
     "Teorema de Bayes",
     "Teorema central do limite"
    ],
    "x": "O segundo vídeo está em youtube.com/watch?v=zeJD6dqJ5lo",
    "nv": 1,
    "sig": "Bayes",
    "m": "dist",
    "d": "Dois vídeos curtos: o teorema de Bayes, para atualizar uma crença com dados novos, e o teorema central do limite."
   },
   {
    "id": "cs109",
    "t": "CS109, Probabilidade para Computação",
    "full": "CS109: Introdução à Probabilidade para Cientistas da Computação",
    "i": "Stanford Online",
    "h": 35,
    "u": "https://www.youtube.com/playlist?list=PLoROMvodv4rOpr_A7B9SriE_iZmkanvUg",
    "l": [
     "Aula 1: Contagem",
     "Aula 2: Combinatória",
     "Aula 3: O que é probabilidade",
     "Aula 4: Probabilidade condicional e Bayes",
     "Aula 5: Independência",
     "Aula 6: Variáveis aleatórias e esperança",
     "Aula 7: Variância, Bernoulli e binomial",
     "Aula 8: Poisson",
     "Aula 9: Variáveis aleatórias contínuas",
     "Aula 10: Distribuição normal",
     "Aula 11: Distribuições conjuntas",
     "Aula 12: Inferência",
     "Aula 13: Inferência, parte 2",
     "Aula 14: Modelagem",
     "Aula 15: Inferência geral",
     "Aula 16: Distribuição beta",
     "Aula 17: Soma de variáveis aleatórias",
     "Aula 18: Teorema central do limite",
     "Aula 19: Bootstrap e p-valor",
     "Aula 20: Análise de algoritmos",
     "Aula 21: Máxima verossimilhança (MLE)",
     "Aula 22: Máximo a posteriori (MAP)",
     "Aula 23: Naive Bayes",
     "Aula 24: Regressão logística",
     "Aula 25: Deep learning",
     "Aula 26: Justiça em algoritmos",
     "Aula 27: Probabilidade avançada",
     "Aula 28: O futuro da probabilidade",
     "Aula 29"
    ],
    "k": [
     "Combinatória",
     "Probabilidade condicional e Bayes",
     "Variáveis aleatórias",
     "Distribuições",
     "Inferência",
     "Teorema central do limite",
     "Bootstrap e p-valor",
     "Máxima verossimilhança",
     "Regressão logística"
    ],
    "x": "Curso de 2022, do canal oficial Stanford Online. É a base de probabilidade que o CS229 pede na etapa 3. Tem tradução para português: veja na engrenagem do vídeo.",
    "nv": 2,
    "sig": "CS109",
    "m": "dist",
    "d": "Probabilidade para quem programa: contagem, variáveis aleatórias, distribuições, inferência, máxima verossimilhança e a ponte para o machine learning."
   }
  ],
  "pt": "Regressão linear do zero",
  "tags": [
   "Python",
   "NumPy",
   "Gradiente",
   "Jupyter"
  ]
 },
 {
  "n": 3,
  "id": "teoria",
  "s": "Teoria do ML",
  "t": "A teoria do machine learning",
  "q": "abril de 2027",
  "ini": "2027-04",
  "g": "Entender, com a matemática, como os algoritmos de machine learning aprendem.",
  "p": "Regressão logística, k-means e uma rede neural pequena feitos do zero em NumPy, comparados com a biblioteca pronta.",
  "pre": "Python, da etapa 1, e a matemática da etapa 2.",
  "gh": "",
  "c": [
   {
    "id": "cs50ai",
    "t": "CS50 AI, Introdução à Inteligência Artificial com Python",
    "full": "CS50 AI: Introdução à Inteligência Artificial com Python",
    "i": "Harvard (CS50)",
    "h": 13,
    "u": "https://www.youtube.com/playlist?list=PLhQjrBD2T381PopUTYtMSstgk-hsTGkVm",
    "l": [
     "Introdução",
     "Aula 0: Busca",
     "Aula 1: Conhecimento",
     "Aula 2: Incerteza",
     "Aula 3: Otimização",
     "Aula 4: Aprendizado",
     "Aula 5: Redes neurais",
     "Aula 6: Linguagem"
    ],
    "x": "Playlist oficial do canal CS50. As aulas 0 a 5 foram gravadas em 2020 e a aula 6 em 2023, em inglês, com legenda traduzida. Faça antes do CS229: aqui você entende as ideias com Python, lá você vê a matemática.",
    "nv": 2,
    "sig": "CS50 AI",
    "m": "search",
    "d": "As ideias centrais da IA em Python: busca, lógica, incerteza, otimização, aprendizado, redes neurais e linguagem, com um projeto por aula."
   },
   {
    "id": "nn3b",
    "t": "Neural networks (aquecimento)",
    "full": "Redes Neurais, série visual",
    "i": "3Blue1Brown",
    "h": 3,
    "u": "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi",
    "l": [
     "O que é uma rede neural",
     "Gradiente descendente: como a rede aprende",
     "Backpropagation, a intuição",
     "O cálculo do backpropagation",
     "Transformers explicados visualmente",
     "Atenção nos transformers",
     "Como os LLMs guardam fatos"
    ],
    "k": [
     "Redes neurais",
     "Gradiente descendente",
     "Backpropagation",
     "Transformers e atenção"
    ],
    "nv": 1,
    "sig": "Redes Neurais",
    "m": "nn",
    "d": "Série visual que mostra como uma rede neural aprende com gradiente descendente e backpropagation, e como transformers e atenção funcionam."
   },
   {
    "id": "cs229",
    "t": "CS229, Machine Learning (Spring 2026)",
    "full": "CS229: Machine Learning",
    "i": "Stanford Online",
    "h": 21,
    "u": "https://www.youtube.com/playlist?list=PLaqpC4kq8Gpw",
    "l": [
     "Aula 1: Introdução",
     "Aula 2: Configuração do aprendizado supervisionado",
     "Aula 3: Mínimos quadrados ponderados",
     "Aula 4: Família exponencial, GLMs e classificação",
     "Aula 5: Análise discriminante gaussiana (GDA)",
     "Aula 6: Divisão do dataset e dicas práticas de ML",
     "Aula 7: Redes neurais 1 (arquitetura)",
     "Aula 8: Redes neurais 2 (backpropagation)",
     "Aula 9: K-means e GMM (sem EM)",
     "Aula 10: GMM com EM e PCA",
     "Aula 11: Modelos de difusão",
     "Aula 12: Aprendizado de representações",
     "Aula 13: LLMs e perda de previsão da próxima palavra",
     "Aula 14: Transformers e aprendizado em contexto",
     "Aula 16: Conceitos básicos de RL e policy gradient",
     "Aula 18",
     "Aula 20"
    ],
    "k": [
     "Aprendizado supervisionado",
     "Regressão, GLMs e classificação",
     "Dicas práticas de machine learning",
     "Redes neurais e backpropagation",
     "K-means, GMM, EM e PCA",
     "Modelos de difusão e representações",
     "LLMs e transformers",
     "Aprendizado por reforço"
    ],
    "x": "Playlist completa do canal oficial Stanford Online, com 17 aulas. Tem dublagem automática do YouTube: em Configurações, Faixa de áudio, escolha Português. A playlist pula as aulas 15, 17 e 19, e no YouTube as aulas 18 e 20 aparecem com o mesmo título da aula 10.",
    "nv": 3,
    "sig": "CS229",
    "m": "scatter",
    "d": "O curso de machine learning de Stanford com a matemática completa: aprendizado supervisionado, redes neurais, k-means, PCA, difusão, LLMs e aprendizado por reforço."
   }
  ],
  "pt": "Algoritmos de ML feitos à mão",
  "tags": [
   "NumPy",
   "Regressão logística",
   "K-means",
   "Rede neural"
  ]
 },
 {
  "n": 4,
  "id": "mlpratica",
  "s": "ML na prática",
  "t": "Machine learning na prática",
  "q": "maio de 2027",
  "ini": "2027-05",
  "g": "Usar a teoria da etapa 3 com dados reais: treinar modelos, medir se prestam e colocar um no ar com API e Docker.",
  "p": "Um modelo treinado com dados públicos, servido por uma API em FastAPI dentro de um container Docker, com um README que explica o problema e o resultado.",
  "pre": "Python, Git e terminal, da etapa 1, e a teoria da etapa 3.",
  "gh": "",
  "c": [
   {
    "id": "mlzoom",
    "t": "ML Zoomcamp",
    "full": "Machine Learning Zoomcamp",
    "i": "DataTalksClub",
    "h": 24,
    "u": "https://www.youtube.com/playlist?list=PL3MmuxUbc_hIhxl5Ji8t4O6lPAOpHaCLR",
    "l": [
     "Módulo 1: Introdução ao machine learning",
     "Módulo 2: Regressão",
     "Módulo 3: Classificação",
     "Módulo 4: Métricas de avaliação",
     "Módulo 5: Deploy de modelos",
     "Módulo 6: Árvores de decisão e ensembles",
     "Módulo 8: Redes neurais e deep learning",
     "Módulo 9: Deep learning serverless",
     "Módulo 10: Kubernetes"
    ],
    "k": [
     "Regressão e classificação",
     "Métricas de avaliação",
     "Árvores, random forest e XGBoost",
     "Deploy com API e Docker",
     "Redes neurais",
     "Serverless e Kubernetes"
    ],
    "x": "O curso não tem módulo 7. A maior parte dos vídeos é de 2021, com aulas ao vivo de 2025 sobre AWS Lambda, FastAPI e Kubernetes. Onde o vídeo usar Flask ou TensorFlow, siga o material do GitHub (github.com/DataTalksClub/machine-learning-zoomcamp), que já traz FastAPI e PyTorch. O certificado oficial só sai para quem faz a turma ao vivo. A de 2026 começou em setembro.",
    "nv": 2,
    "sig": "ML Zoomcamp",
    "m": "scatter",
    "d": "Machine learning na prática, com projetos: regressão, classificação, métricas, árvores e ensembles, deep learning e como colocar o modelo no ar com Docker e Kubernetes."
   }
  ],
  "pt": "Modelo no ar com uma API",
  "tags": [
   "scikit-learn",
   "FastAPI",
   "Docker",
   "Métricas"
  ]
 },
 {
  "n": 5,
  "id": "dl",
  "s": "Deep learning",
  "t": "Deep learning e GPT do zero",
  "q": "junho de 2027",
  "ini": "2027-06",
  "g": "Construir e treinar redes neurais, até chegar a um GPT escrito linha por linha.",
  "p": "Um classificador de imagens em PyTorch numa página que qualquer pessoa pode testar e um mini GPT treinado com textos em português de domínio público, como a obra de Machado de Assis.",
  "pre": "A teoria da etapa 3 e a prática da etapa 4.",
  "gh": "",
  "c": [
   {
    "id": "mit191",
    "t": "MIT 6.S191, Introduction to Deep Learning (2027)",
    "full": "MIT 6.S191: Introdução ao Deep Learning",
    "i": "MIT",
    "h": 16,
    "u": "https://www.youtube.com/playlist?list=PLtBw6njQRU-rwp5__7C0oIVt26ZgjG9NI",
    "l": [
     "Aula 1: Introdução ao deep learning",
     "Aula 2: Modelagem de sequências",
     "Laboratório 1: deep learning em Python e geração de música",
     "Aula 3: Visão computacional (CNN)",
     "Aula 4: Modelos generativos",
     "Laboratório 2: sistemas de detecção facial",
     "Aula 5: Aprendizado por reforço profundo",
     "Aula 6: Novas fronteiras",
     "Laboratório 3: fine-tuning de um LLM",
     "Aula 7: palestra convidada",
     "Aula 8: palestra convidada",
     "Aula 9: palestra convidada",
     "Aula 10: palestra convidada"
    ],
    "k": [
     "Redes neurais",
     "Modelos de sequência",
     "Visão computacional com CNN",
     "Modelos generativos",
     "Aprendizado por reforço profundo",
     "Fine-tuning de LLM"
    ],
    "x": "As aulas da edição 2027 acontecem de 4 a 8 de janeiro de 2027 e os vídeos saem depois. A playlist junta várias edições: assista só a mais recente.",
    "nv": 2,
    "sig": "MIT 6.S191",
    "m": "nn",
    "d": "O bootcamp de deep learning do MIT: redes de sequência, visão computacional, modelos generativos, aprendizado por reforço e laboratórios em Python."
   },
   {
    "id": "z2h",
    "t": "Neural Networks: Zero to Hero",
    "full": "Neural Networks: Zero to Hero",
    "i": "Andrej Karpathy",
    "h": 20,
    "u": "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ",
    "l": [
     "micrograd: backpropagation do zero",
     "makemore 1: modelo de bigramas",
     "makemore 2: MLP",
     "makemore 3: ativações e batchnorm",
     "makemore 4: backprop na mão",
     "makemore 5: WaveNet",
     "Construir um GPT do zero",
     "Construir o tokenizer do GPT",
     "Reproduzir o GPT-2 (124M)"
    ],
    "k": [
     "Backpropagation do zero",
     "Modelos de linguagem por caracteres",
     "MLP e batchnorm",
     "Construir um GPT",
     "Tokenização",
     "Reproduzir o GPT-2"
    ],
    "x": "Programe junto, pausando o vídeo. Reproduzir o GPT-2 inteiro pede placa de vídeo alugada, então aqui basta assistir.",
    "nv": 3,
    "sig": "Zero to Hero",
    "m": "gpt",
    "d": "Redes neurais escritas linha por linha, do backpropagation do zero até construir um GPT e reproduzir o GPT-2, programando junto com o vídeo."
   }
  ],
  "pt": "Classificador de imagens e mini GPT",
  "tags": [
   "PyTorch",
   "Visão computacional",
   "Transformers",
   "Página web"
  ]
 },
 {
  "n": 6,
  "id": "llms",
  "s": "Teoria de LLMs",
  "t": "A teoria dos LLMs",
  "q": "julho de 2027",
  "ini": "2027-07",
  "g": "Entender como os modelos atuais são treinados, ajustados, usados em sistemas e avaliados.",
  "p": "Ajustar um modelo pequeno e aberto com textos em português e comparar as respostas antes e depois em 30 perguntas.",
  "pre": "Redes neurais e o GPT da etapa 5.",
  "gh": "",
  "c": [
   {
    "id": "deepdive",
    "t": "Deep Dive into LLMs like ChatGPT",
    "full": "Deep Dive em LLMs como o ChatGPT",
    "i": "Andrej Karpathy",
    "h": 3.5,
    "u": "https://www.youtube.com/watch?v=7xTGNNLPyMI",
    "l": [
     "Parte 1: dados de pré-treino e tokenização",
     "Parte 2: a rede neural, inferência e o modelo base",
     "Parte 3: pós-treino e conversas",
     "Parte 4: alucinações, ferramentas e memória",
     "Parte 5: aprendizado por reforço e modelos de raciocínio",
     "Parte 6: o que vem por aí"
    ],
    "k": [
     "Pré-treino",
     "Tokenização",
     "Modelo base",
     "Pós-treino",
     "Alucinações e uso de ferramentas",
     "Modelos de raciocínio"
    ],
    "x": "É um vídeo só, longo. Marque cada parte conforme avança. Veja antes do LLM Zoomcamp, para saber o que acontece dentro do modelo que você vai usar.",
    "nv": 1,
    "sig": "LLMs por dentro",
    "m": "tok",
    "d": "Como um LLM como o ChatGPT é feito, do começo ao fim: dados, tokens, pré-treino, pós-treino, alucinações, ferramentas e modelos de raciocínio."
   },
   {
    "id": "cme295",
    "t": "CME295, Transformers e LLMs (Autumn 2026)",
    "full": "CME295: Transformers e Large Language Models",
    "i": "Stanford Online",
    "h": 16,
    "u": "https://www.youtube.com/playlist?list=PLakGfbKCei80",
    "l": [
     "Aula 1: Transformers",
     "Aula 2: Large language models",
     "Aula 3: Treinamento de LLMs",
     "Aula 4: Aprendizado por reforço com LLMs",
     "Aula 5: Sistemas com LLMs",
     "Aula 6: Agentes de IA",
     "Aula 7: Avaliação de LLMs",
     "Aula 8: LLMs de difusão",
     "Aula 9: Tendências"
    ],
    "x": "Playlist completa do canal oficial Stanford Online, com 9 aulas. Em inglês, com legenda. Se aparecer a faixa de áudio em português (Configurações, Faixa de áudio), escolha Português; se não, use Legendas, Traduzir automaticamente, Português.",
    "nv": 3,
    "sig": "CME295",
    "m": "tok",
    "d": "Transformers e LLMs em nível de faculdade: arquitetura, treino, aprendizado por reforço, sistemas com LLM, agentes, avaliação e tendências."
   }
  ],
  "pt": "Ajuste fino de um modelo aberto",
  "tags": [
   "Fine-tuning",
   "Modelos abertos",
   "PyTorch",
   "Avaliação"
  ]
 },
 {
  "n": 7,
  "id": "apps",
  "s": "Apps com LLM",
  "t": "Aplicações com LLM na prática",
  "q": "agosto de 2027",
  "ini": "2027-08",
  "g": "Construir um app que responde com base em documentos e provar, com números, que ele acerta.",
  "p": "Um assistente no ar que responde dúvidas sobre a LGPD citando o artigo da lei, feito com LangChain e LangGraph e publicado na AWS, com o Bedrock como modelo. Tem 50 perguntas de teste, um juiz com LLM e um painel com a taxa de acerto. A nuvem pode gerar custo: antes de começar, crie um alerta de gasto na conta e desligue o que não estiver usando.",
  "pre": "A teoria da etapa 6, o Docker da etapa 4 e o básico da AWS que você estuda em paralelo desde a etapa 4.",
  "ex": [
   {
    "t": "Claude Platform 101",
    "u": "https://academy.claude.com/courses/claude-platform-101",
    "d": "curso grátis da Claude Academy, da primeira chamada à API até um agente. Para programar junto, a API cobra pelo uso."
   },
   {
    "t": "Build an MCP server",
    "u": "https://academy.claude.com/courses/build-an-mcp-server",
    "d": "curso grátis da Claude Academy sobre como ligar o Claude a outros sistemas com MCP."
   },
   {
    "t": "Documentação da API do Claude",
    "u": "https://platform.claude.com/docs/en/get-started",
    "d": "os primeiros passos oficiais para usar a API."
   },
   {
    "t": "Documentação do MCP",
    "u": "https://modelcontextprotocol.io/docs/getting-started/intro",
    "d": "o que é o MCP e como montar servidores e clientes."
   }
  ],
  "gh": "",
  "c": [
   {
    "id": "llmzoom",
    "t": "LLM Zoomcamp (2026)",
    "full": "LLM Zoomcamp: aplicações com LLM, RAG e agentes",
    "i": "DataTalksClub",
    "h": 10,
    "u": "https://www.youtube.com/playlist?list=PL3MmuxUbc_hLZFNgSad56pDBKK8KO0XIv",
    "l": [
     "Módulo 1: RAG com agentes",
     "Módulo 2: Busca vetorial",
     "Módulo 3: Orquestração",
     "Workshop: ingestão de dados com dlt",
     "Módulo 4: Avaliação",
     "Módulo 5: Monitoramento",
     "Módulo 6: Boas práticas",
     "Módulo 7: Projeto de ponta a ponta"
    ],
    "k": [
     "RAG e function calling",
     "Embeddings e busca vetorial",
     "Orquestração",
     "Avaliação de respostas",
     "Monitoramento",
     "Busca híbrida e reranking"
    ],
    "x": "Vídeos gravados em 2026. Não precisa de placa de vídeo nem de experiência com ML. O curso estima de 1 a 5 dólares em uso de API.",
    "nv": 2,
    "sig": "LLM Zoomcamp",
    "m": "rag",
    "d": "Como montar apps que respondem com base em documentos: RAG, busca vetorial, orquestração, avaliação e monitoramento, até um projeto completo."
   },
   {
    "id": "evals",
    "t": "LLM Evals",
    "full": "Avaliação de aplicações com LLM (LLM Evals)",
    "i": "Hamel Husain",
    "h": 30,
    "u": "https://www.youtube.com/playlist?list=PLgIaq8VgndJvt-HKMHPXehyJNNXQsAVHD",
    "l": [
     "Palestras 1 a 5",
     "Palestras 6 a 10",
     "Palestras 11 a 15",
     "Palestras 16 a 20",
     "Palestras 21 a 25",
     "Palestras 26 a 30",
     "Palestras 31 a 35",
     "Palestras 36 e 37"
    ],
    "k": [
     "Avaliação de apps com LLM",
     "LLM como juiz",
     "Análise de erros",
     "Casos reais de empresas"
    ],
    "x": "São 37 palestras. Marque cada bloco de cinco quando terminar.",
    "nv": 2,
    "sig": "LLM Evals",
    "m": "gauge",
    "d": "Como medir se um app com LLM funciona de verdade: análise de erros, casos de teste, LLM como juiz e exemplos de empresas reais."
   }
  ],
  "pt": "Assistente da LGPD com RAG",
  "tags": [
   "LangChain",
   "LangGraph",
   "AWS Bedrock",
   "LLM como juiz"
  ]
 },
 {
  "n": 8,
  "id": "de",
  "s": "Eng. de dados",
  "t": "Engenharia de dados",
  "q": "setembro de 2027",
  "ini": "2027-09",
  "g": "Montar o caminho que leva os dados até o modelo: coletar, organizar, guardar e atualizar sozinho.",
  "p": "Um pipeline que todo dia baixa dados públicos, como os do IBGE ou do Banco Central, guarda num banco e atualiza sozinho uma tabela pronta para treinar um modelo.",
  "pre": "Python e SQL, da etapa 1, e o Docker da etapa 4.",
  "gh": "",
  "c": [
   {
    "id": "dezoom",
    "t": "Data Engineering Zoomcamp (2026)",
    "full": "Data Engineering Zoomcamp",
    "i": "DataTalksClub",
    "h": 40,
    "u": "https://www.youtube.com/playlist?list=PL3MmuxUbc_hJed7dXYoJw8DoCuVHhGEQb",
    "l": [
     "Módulo 1: Docker, Postgres e Terraform",
     "Módulo 2: orquestração de pipelines com Kestra",
     "Workshop: ingestão de dados com dlt",
     "Módulo 3: data warehouse com BigQuery",
     "Módulo 4: analytics engineering com dbt",
     "Módulo 5: plataformas de dados",
     "Módulo 6: processamento em lote com Spark",
     "Módulo 7: streaming com Kafka"
    ],
    "k": [
     "Docker, Postgres e Terraform",
     "Orquestração de pipelines",
     "Ingestão de dados",
     "Data warehouse",
     "Analytics engineering com dbt",
     "Spark",
     "Streaming com Kafka"
    ],
    "x": "São 69 vídeos. Marque cada módulo quando terminar os vídeos dele. Quando houver duas versões da mesma aula, fique com a mais nova.",
    "nv": 2,
    "sig": "DE Zoomcamp",
    "m": "pipe",
    "d": "Engenharia de dados na prática: Docker, Postgres e Terraform, orquestração de pipelines, data warehouse, dbt, Spark e streaming com Kafka."
   }
  ],
  "pt": "Pipeline diário de dados públicos",
  "tags": [
   "Pipelines",
   "Orquestração",
   "Docker",
   "SQL"
  ]
 },
 {
  "n": 9,
  "id": "mlopsz",
  "s": "MLOps",
  "t": "MLOps",
  "q": "outubro de 2027",
  "ini": "2027-10",
  "g": "Colocar um modelo no ar e cuidar dele depois: registrar os treinos, servir por uma API, monitorar e automatizar.",
  "p": "Pegar o classificador de imagens da etapa 5, registrar os treinos no MLflow, servir o modelo por uma API num container Docker e montar um alerta que avisa quando as imagens novas ficam diferentes das de treino.",
  "pre": "Um modelo treinado, da etapa 5, e os pipelines da etapa 8.",
  "gh": "",
  "c": [
   {
    "id": "mlopszoom",
    "t": "MLOps Zoomcamp",
    "full": "MLOps Zoomcamp: modelos de machine learning em produção",
    "i": "DataTalksClub",
    "h": 12,
    "u": "https://www.youtube.com/playlist?list=PL3MmuxUbc_hIUISrluw_A7wDSmfOhErJK",
    "l": [
     "Módulo 1: Introdução e ambiente",
     "Módulo 2: Registro de experimentos e modelos com MLflow",
     "Módulo 3: Orquestração e pipelines de ML",
     "Módulo 4: Deploy do modelo com API e Docker",
     "Módulo 5: Monitoramento do modelo",
     "Módulo 6: Boas práticas: testes, CI/CD e infraestrutura como código"
    ],
    "k": [
     "MLflow",
     "Pipelines de ML",
     "Deploy com Docker",
     "Monitoramento de modelos",
     "Testes e CI/CD"
    ],
    "x": "São 43 vídeos. Marque cada módulo quando terminar os vídeos dele. A maior parte foi gravada em 2022, e as ferramentas continuam as mais usadas. A aula de streaming na AWS é opcional.",
    "nv": 2,
    "sig": "MLOps Zoomcamp",
    "m": "box",
    "d": "Como manter um modelo no ar: registrar experimentos com MLflow, orquestrar o treino, servir por API com Docker, monitorar e automatizar com CI/CD."
   }
  ],
  "pt": "Modelo monitorado em produção",
  "tags": [
   "MLflow",
   "Docker",
   "API",
   "Monitoramento"
  ]
 },
 {
  "n": 10,
  "id": "scratch",
  "s": "LLM do zero",
  "t": "Construir um LLM do zero",
  "q": "novembro de 2027",
  "ini": "2027-11",
  "g": "Dominar cada parte da criação de um LLM: dados, arquitetura, treino em GPU, escala e alinhamento.",
  "p": "Um modelo de linguagem pequeno treinado do zero com texto em português de domínio público, com um relatório que compara o resultado com o mini GPT da etapa 5.",
  "pre": "Tudo o que veio antes, principalmente o PyTorch e o GPT da etapa 5.",
  "gh": "",
  "c": [
   {
    "id": "cs336",
    "t": "CS336, Language Modeling from Scratch (Spring 2026)",
    "full": "CS336: Modelos de Linguagem do Zero",
    "i": "Stanford Online",
    "h": 25,
    "u": "https://www.youtube.com/playlist?list=PLoROMvodv4rMqXOcazWaTUHhq-yembLCV",
    "l": [
     "Aula 1: Visão geral e tokenização",
     "Aula 2: PyTorch (einops)",
     "Aula 3: Arquiteturas",
     "Aula 4: Alternativas à atenção",
     "Aula 5: GPUs e TPUs",
     "Aula 6: Kernels, Triton e XLA",
     "Aula 7: Paralelismo",
     "Aula 8: Paralelismo, parte 2",
     "Aula 9: Leis de escala",
     "Aula 10: Inferência",
     "Aula 11: Leis de escala, parte 2",
     "Aula 12: Avaliação",
     "Aula 13: Dados: fontes e conjuntos",
     "Aula 14: Dados: filtragem e mistura",
     "Aula 15: Pós-treino",
     "Aula 16: Pós-treino com aprendizado por reforço",
     "Aula 17: Alinhamento e multimodalidade",
     "Aula 18"
    ],
    "k": [
     "Tokenização",
     "Arquiteturas e atenção",
     "GPUs e paralelismo",
     "Leis de escala",
     "Inferência",
     "Dados de pré-treino",
     "Avaliação",
     "Pós-treino e alinhamento"
    ],
    "x": "O curso mais difícil da trilha. Os trabalhos de Stanford pedem muito código e GPU alugada por hora, então comece assistindo e teste em escala pequena.",
    "nv": 3,
    "sig": "CS336",
    "m": "chip",
    "d": "Construir um LLM do zero em Stanford: tokenização, arquitetura, GPUs, paralelismo, leis de escala, inferência, dados, pós-treino e alinhamento."
   }
  ],
  "pt": "Um LLM pequeno treinado do zero",
  "tags": [
   "PyTorch",
   "Tokenização",
   "GPU",
   "Relatório"
  ]
 },
 {
  "n": 11,
  "id": "final",
  "s": "Agentes",
  "t": "Agentes de IA e projeto final",
  "q": "dezembro de 2027",
  "ini": "2027-12",
  "g": "Construir agentes que usam ferramentas e funcionam em produção, com os riscos sob controle.",
  "p": "Um trabalho de Forward Deployed Engineer de ponta a ponta: um cliente inventado, o problema em uma página, um agente feito com LangGraph que usa o assistente da LGPD e uma ferramenta, no ar na mesma conta da AWS com monitoramento e avaliação, e um vídeo de 5 minutos em português e em inglês. Mantenha o alerta de gasto ligado e desligue os recursos quando terminar de gravar.",
  "pre": "Tudo o que veio antes, principalmente as etapas 6, 7 e 9.",
  "ex": [
   {
    "t": "Claude Agent SDK",
    "u": "https://code.claude.com/docs/en/agent-sdk/overview",
    "d": "documentação oficial para construir agentes em Python ou TypeScript. O uso é pago pela API."
   },
   {
    "t": "Understanding Quantum Information and Computation",
    "u": "https://www.youtube.com/playlist?list=PLOFEBzvs-VvqKKMXX4vbi4EB1uaErFMSO",
    "d": "curso grátis de computação quântica do canal Qiskit, da IBM, com John Watrous, para janeiro de 2028, depois da trilha. São 16 aulas, cerca de 15,5 h de vídeo, em inglês com legenda traduzida. Usa bastante álgebra linear e não entra na carga horária, na porcentagem nem no certificado final."
   },
   {
    "t": "Projeto opcional: rede neural que corrige erros quânticos",
    "u": "https://pypi.org/project/stim/",
    "d": "junto com o curso, em janeiro de 2028. Você gera erros simulados num código de correção com o Stim, uma biblioteca gratuita que simula circuitos quânticos, treina uma rede neural pequena com PyTorch para escolher a correção e compara o acerto com um decodificador clássico. Publique no GitHub com os gráficos e um README. Não conta nos 11 projetos."
   }
  ],
  "gh": "",
  "c": [
   {
    "id": "agentic",
    "t": "Agentic AI MOOC (2025)",
    "full": "Agentic AI: agentes de IA, do protótipo à produção",
    "i": "Berkeley RDI",
    "h": 20,
    "u": "https://www.youtube.com/playlist?list=PLS01nW3RtgoqGkm4UeqNeZLccW-OGc1fJ",
    "l": [
     "Introdução",
     "Visão geral de agentes com LLM",
     "Evolução do design de sistemas na visão do engenheiro de IA",
     "Pós-treino de agentes verificáveis",
     "Avaliação de agentes",
     "Desafios e lições do treino de modelos agênticos",
     "IA multiagente",
     "Ruído previsível em LLMs",
     "Agentes para automatizar descobertas científicas",
     "Lições práticas de agentes em produção",
     "Sistemas multiagentes na era dos LLMs",
     "Agentes autônomos: corpo, interação e aprendizado",
     "Segurança e proteção de IA agêntica"
    ],
    "k": [
     "Raciocínio e planejamento",
     "Avaliação de agentes",
     "Sistemas multiagentes",
     "Agentes em produção",
     "Riscos e segurança"
    ],
    "x": "A lista segue o programa do curso. Se alguma aula não estiver na playlist, marque mesmo assim para fechar o curso.",
    "nv": 3,
    "sig": "Agentic AI",
    "m": "agent",
    "d": "Agentes de IA do protótipo à produção, com pesquisadores e empresas: como treinar, avaliar, combinar vários agentes e proteger sistemas agênticos."
   }
  ],
  "pt": "Agente de ponta a ponta",
  "tags": [
   "LangGraph",
   "AWS",
   "Avaliação",
   "Monitoramento",
   "Vídeo"
  ]
 }
];
