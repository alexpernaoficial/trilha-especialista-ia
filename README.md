# Trilha de IA

Um site para acompanhar uma trilha de estudos de 10 etapas, do zero a especialista em inteligência artificial, de janeiro de 2027 a dezembro de 2028, com aulas gratuitas.

A trilha começa pela base de computação e matemática, passa por machine learning, deep learning, engenharia de dados e MLOps, e termina em LLMs e agentes de IA em produção. Cada etapa tem um projeto prático.

## O que o site faz

- Mostra a trilha como uma linha de metrô: cada etapa é uma estação que se acende conforme o progresso.
- Deixa marcar cada aula assistida e cada projeto entregue.
- Calcula a porcentagem de cada curso, de cada etapa e da trilha toda.
- Mostra qual é a próxima aula.
- Ao terminar um curso, gera um certificado simbólico em imagem (nome, escola, data, carga horária aproximada e temas estudados) e um texto pronto para o LinkedIn.
- Ao terminar todos os cursos, gera um certificado final da trilha, com a carga horária total e a lista de cursos e escolas.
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
- `gh`, em cada etapa: o link do seu projeto no GitHub. Deixe vazio até terminar; quando preencher, aparece o botão "Ver meu projeto no GitHub".

Ao mudar a lista de aulas de um curso, mantenha o `id` do curso para não perder o que já foi marcado.

## Estrutura

```
index.html       a página
css/estilo.css   o visual, com tema claro e escuro
js/dados.js      a trilha (etapas, cursos, aulas e projetos)
js/app.js        progresso, mapa, backup e certificados
```

## Tecnologias

HTML, CSS e JavaScript puro, sem framework e sem etapa de build. As fontes Space Grotesk e Inter vêm do Google Fonts. O certificado é desenhado com Canvas.

## Fontes das aulas

As aulas são de quem as publicou: Harvard (CS50), MIT, Stanford Online, 3Blue1Brown, Andrej Karpathy, DataTalksClub, Hamel Husain e Berkeley RDI. O site só organiza os links e o progresso.
