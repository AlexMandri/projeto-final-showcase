Padaria do Bairro (Padaria Caieirense)

Este é o site oficial da Padaria Caieirense, inicialmente desenvolvido com estrutura puramente HTML.

O objetivo deste projeto é apresentar a história, os produtos, o diferencial e as informações de contato da padaria. [cite_start]Posteriormente, o projeto será enriquecido com CSS para estilização e JavaScript para interatividade e funcionalidades.

Estrutura de Pastas e Arquivos

Para manter o projeto organizado, utilizamos a seguinte estrutura de pastas para armazenar os diferentes tipos de arquivos:

CSS: Destinada aos arquivos de **estilo** do site[cite: 2].
IMAGENS: Contém as imagens dos produtos e os ícones utilizados no site.
images/produtos/: Imagens focadas nos produtos (ex: croissant-com-cafe.jpg, dunts.jpg).
images/ambiente/: Imagens do ambiente interno da padaria (ex: balcao.jpg, forno.jpg).
JS: Para os arquivos de interatividade e funcionalidades com JavaScript.
videos: Pasta criada para armazenar os vídeos promocionais e de ambiente (ex: video promocional.mp4, cafe-com-doce.mp4).
index.html: O arquivo principal que contém todo o conteúdo da página.

Estrutura do Conteúdo (index.html)

A estrutura principal do site é organizada por três elementos semânticos principais: <header>, <main> e <footer>.

<header>
Contém o topo da página com as informações centrais da padaria:
Um título principal (<h1>Padaria Caieirense)[cite: 6].
Uma frase de efeito (<p>Tradição e sabor que aquecem o coração desde 1980`).

<main>
Contém o conteúdo principal do site, dividido em quatro seções (<section>):

A História da Padaria Caieirense: Narra a história da fundação da padaria em 1980 até os dias atuais. <p>, <article> contendo um <video>. 

Nossos Produtos: Apresenta os itens vendidos. Listas (<ul>, <h3>) para Pães e Doces. Uma tabela (<table>) detalhando o cardápio (Categoria, Produto, Descrição, Preço). <article> com diversas imagens (<img>) dos produtos e um <video>.

Nosso Diferencial: Destaca a proposta de valor, como a tradição, o atendimento e os ingredientes frescos. <p>, Lista ordenada (<ol>) de diferenciais. <article> com imagens e um <video>.

Endereço, Contato e Horário: Informações logísticas e de contato. Endereço (<address>). Horário de Funcionamento em formato de tabela (table>). Contato (Telefone, E-mail, WhatsApp) em lista (<ul>). |

<footer>
Contém o rodapé da página:
Uma frase de direitos autorais (&copy; 2025 Padaria do Bairro. Todos os direitos reservados.)

Meta Informações

O arquivo HTML inclui meta tags essenciais para otimização e exibição correta:
* `charset="UTF-8"`: Definição do conjunto de caracteres.
* `name="viewport"`: Configuração de visualização para dispositivos móveis.
* `name="description"`: Breve descrição do site para motores de busca.
* `name="keywords"`: Palavras-chave relevantes (ex: *padaria, pães, doces, Caieiras*).
* `<title>Padaria Caieirense</title>`: Título exibido na aba do navegador.

*Estrutura de pastas e aquivos:

📁 padaria-do-bairro/
├──📁css/
│   ├──📄formulario.css
│   └──📄style.css
├──📁font/
│   └──🆎bubblegum-sans-regular.otf
├──📁form/
│   ├──📄cadastro.html
│   ├──📄contato.html
│   ├──📄feedback.html
│   └──📄pedidos.html
├──📁images/
│   ├──📂ambiente
│   │   ├──🖼️balcao-frente.jpg
│   │   ├──🖼️balcao.servico.jpg
│   │   ├──🖼️balcao.jpg
│   │   ├──🖼️bancada-interna.png
│   │   └──🖼️forno.jpg
│   ├──📂logo
│   │    └──🪐logo2
│   └──📂produtos
│       ├──🖼️croissant-com-cafe.jpg
│       ├──🖼️croissant.jpg
│       ├──🖼️dunts.jpg
│       ├──🖼️estufa.jpg
│       └──🖼️varios-produtos.jpg
├──📁js/
├──📁videos                        
│   ├──📹cafe-com-doce.mp4
│   ├──📹cafe-com-leite.mp4
│   └──📹video-promocional.mp4                   
├──📄index.html 
└──📋Readme.txt