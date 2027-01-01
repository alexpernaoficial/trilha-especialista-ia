# Trilha de IA

Um site para acompanhar uma trilha de estudos de 11 etapas e 23 cursos, do zero a especialista em inteligência artificial, de janeiro de 2027 a dezembro de 2029, com aulas gratuitas.

A trilha segue a ordem teoria antes da prática: começa pela base de computação e matemática, passa pela teoria do machine learning, machine learning na prática, deep learning, teoria dos LLMs, aplicações com LLM, engenharia de dados, MLOps e agentes de IA, e termina construindo um modelo de linguagem do zero. Cada etapa tem um projeto prático.

## O que o site faz

- Mostra a trilha como uma linha de metrô: cada etapa é uma estação que se acende conforme o progresso.
- Dá a cada curso uma capa desenhada pelo próprio site, uma descrição curta, o nível, as horas de vídeo e um botão para assistir.
- Mostra as horas de vídeo de cada curso, de cada etapa e da trilha toda, e no topo a carga horária, as horas assistidas e as que faltam.
- Apresenta o projeto de cada etapa como um cartão, com o nome, o que entregar e as ferramentas usadas.
- Lista todos os cursos num catálogo com filtros por nível, duração do vídeo e situação.
- Deixa marcar cada aula assistida e cada projeto entregue.
- Calcula a porcentagem de cada curso, de cada etapa e da trilha toda.
- Mostra qual é a próxima aula.
- Ao terminar um curso, gera um certificado simbólico em imagem (nome, escola, data, horas de vídeo aproximadas e temas estudados) e um texto pronto para o LinkedIn.
- Ao terminar todos os cursos, gera um certificado final da trilha, com o total de horas e a lista de cursos e escolas.
- Guarda o progresso no navegador de quem abre o site, sem conta e sem servidor.
- Tem um código de backup para levar o progresso de um aparelho para outro.

## Sobre os certificados

Os certificados são registros pessoais de estudo autodirigido. Eles não são emitidos nem reconhecidos pelas instituições que publicaram as aulas, não usam logos e dizem isso no próprio texto.

## Como usar

Abra o arquivo `index.html` no navegador. Não precisa instalar nada.

Para publicar no GitHub Pages:

1. Suba os arquivos para um repositório.
2. No repositório, abra Settings, depois Pages.
3. Em Source, escolha a branch `main` e a pasta `/ (root)`.
4. O site fica no endereço que o GitHub mostrar nessa tela.

## Como personalizar

Tudo o que é conteúdo está em `js/dados.js`:

- `AUTOR`: o nome que aparece no topo e vem preenchido no certificado. Deixe vazio para não mostrar nome.
- `PERIODO`: o intervalo de datas que aparece no topo.
- `TRILHA`: as etapas, os cursos, as aulas, os links e os projetos.
- `pre`, em cada etapa: o que estudar antes dela.
- `pt` e `tags`, em cada etapa: o nome do projeto e as ferramentas que ele usa.
- `d`, `nv`, `sig` e `m`, em cada curso: a descrição curta, o nível (1 a 3), o texto e o desenho da capa.
- `gh`, em cada etapa: o link do seu projeto no GitHub. Deixe vazio até terminar; quando preencher, aparece o botão "Ver meu projeto no GitHub".

Ao mudar a lista de aulas de um curso, mantenha o `id` do curso para não perder o que já foi marcado.

## Estrutura

```
index.html       a página
css/estilo.css   o visual, com tema claro e escuro
js/dados.js      a trilha (etapas, cursos, aulas e projetos)
js/capas.js      as capas desenhadas de cada curso
js/app.js        progresso, mapa, filtros, backup e certificados
```

## Tecnologias

HTML, CSS e JavaScript puro, sem framework e sem etapa de build. As fontes Space Grotesk e Inter vêm do Google Fonts. O certificado é desenhado com Canvas.

## Fontes das aulas

As aulas são de quem as publicou: Harvard (CS50), MIT, Stanford Online, 3Blue1Brown, Andrej Karpathy, DataTalksClub, Hamel Husain e Berkeley RDI. O site só organiza os links e o progresso.
