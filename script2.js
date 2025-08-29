const conteudo = document.getElementById('conteudo');
const menuToggle = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');


const conteudos = {
  // sub item NavBar
  "navbar": `
  <h1>Navbar</h1>
    <p>Abaixo, uma explicação sobre o que faz cada item da navbar do formulário.</p>
    <img src="imgs/navBar1.png" alt="Item da Navbar">
    <p>Ao clicar nesse link, o usuário vai voltar para a página inicial do google formulário.</p>
    <img src="imgs/navBar2.png" alt="Página inicial do Google Formulário">
    <p>A área destacada corresponde ao <strong>título do formulário</strong>. Caso seja necessário alterá-lo, o desenvolvedor deve <strong>clicar duas vezes sobre o título</strong> e substituir pelo texto desejado.</p>
    <img src="imgs/navBar3.png" alt="Título do formulário">
    <p>O próximo card refere-se à <strong>localização do formulário</strong>. Caso o formulário ainda não esteja alocado em nenhuma pasta, é possível <strong>selecionar a pasta do Google Drive</strong> onde deseja armazená-lo. Se o formulário já estiver alocado, será exibida a <strong>pasta atual</strong> em que ele se encontra.</p>
    <img src="imgs/navBar4.png" alt="Localização do formulário">
    <p>Este é o <strong>card que é exibido ao clicar no link</strong> mencionado anteriormente, mostrando as opções e informações relacionadas à ação selecionada.</p>
    <img src="imgs/navBar5.png" alt="Card de opções do formulário">
    <p>Na área destacada, é exibida a <strong>pasta em que o arquivo está alocado</strong>. Caso o nome da pasta não seja exibido, o formulário encontra-se <strong>apenas salvo no Google Drive</strong>, sem uma pasta específica.</p>
    <img src="imgs/navBar6.png" alt="Pasta atual do formulário">
    <p>A área destacada corresponde à seção <strong>“Sugestões”</strong>, que apresenta <strong>indicações de pastas do Google Drive</strong> para auxiliar na alocação do formulário.</p>
    <img src="imgs/navBar7.png" alt="Sugestões de pastas">
    <p>A seção <strong>“Com estrela”</strong> exibe as <strong>pastas que foram marcadas como favoritas</strong>, apresentando rapidamente as opções mais utilizadas para alocação do formulário.</p>
    <img src="imgs/navBar8.png" alt="Pastas com estrela">
    <p>A seção <strong>“Todos os locais”</strong> apresenta uma <strong>lista completa de todos os locais disponíveis</strong>, permitindo que você selecione a pasta desejada para alocar o formulário.</p>
    <img src="imgs/navBar9.png" alt="Todos os locais">
    <p>Ao clicar em <strong>“Meu Drive”</strong>, será aberta uma seção relacionada ao seu <strong>Google Drive</strong>, exibindo uma <strong>lista de todas as pastas</strong> que você possui, permitindo selecionar o local desejado para alocação do formulário.</p>
    <img src="imgs/navBar10.png" alt="Meu Drive">
    <img src="imgs/navBar11.png" alt="Drives compartilhados">
    <p>Ao retornar à página inicial e clicar em <strong>“Drives compartilhados”</strong>, será exibida uma <strong>lista de pastas que você compartilhou com outras pessoas</strong>, permitindo visualizar os locais disponíveis para alocação do formulário.</p>
    <img src="imgs/navBar12.png" alt="Drives compartilhados">
    <p>Ao sair dessa tela, é possível clicar em <strong>“Computadores”</strong>, que exibe uma <strong>lista de computadores que foram ou estão sincronizados</strong> com a sua conta, permitindo localizar arquivos ou pastas armazenados nesses dispositivos.</p>
    <img src="imgs/navBar13.png" alt="Computadores sincronizados">
    <p>Ao sair dessa tela e acessar <strong>“Compartilhados comigo”</strong>, é possível visualizar uma <strong>lista de pastas do Google Drive de outras pessoas que foram compartilhadas com você</strong>, permitindo acessar arquivos disponíveis por colaboradores.</p>
    <img src="imgs/navBar14.png" alt="Compartilhados comigo">
    <p>Ao selecionar a pasta desejada para alocação do formulário, clique sobre ela. O <strong>botão localizado no canto inferior direito</strong> ficará azul, indicando que a ação está pronta para ser confirmada. Para concluir a alocação do arquivo, clique nesse botão. Após essa ação, o formulário estará <strong>efetivamente armazenado na pasta selecionada</strong>.</p>
    <img src="imgs/navBar15.png" alt="Confirmação da alocação">
    <p>No próximo ícone da <strong>navBar</strong>, representado por uma <strong>estrela</strong>, é possível <strong>adicionar o formulário aos favoritos</strong>. Ao marcar o formulário com estrela, ele será exibido na aba <strong>“Favoritos”</strong> do seu Google Drive, permitindo acesso rápido sempre que necessário.</p>
    <img src="imgs/navBar16.png" alt="Adicionar aos favoritos">
    <p>Ao clicar no <strong>ícone de paleta de cores (godê de artista)</strong>, é possível <strong>personalizar o tema do formulário</strong>, ajustando cores, fundos e elementos visuais conforme sua preferência.</p>
    <img src="imgs/navBar17.png" alt="Paleta de cores do formulário">
    <p>Ao clicar sobre o ícone, será exibido o <strong>card correspondente</strong>, apresentando as opções disponíveis para personalização do tema do formulário.</p>
    <img src="imgs/navBar18.png" alt="Opções de personalização">
    <p>Nesta aba, é possível <strong>personalizar os seguintes componentes</strong> do formulário, ajustando o visual de acordo com suas preferências.</p>
  `,

  "navbar-cabecalho": `
  <h1>Cabeçalho</h1>
  <p>É possível personalizar <strong>tanto a fonte do cabeçalho quanto o tamanho da letra</strong> do formulário. Para alterar a fonte do cabeçalho, clique sobre o <strong>botão de seleção de fonte</strong>, conforme destacado na interface.</p>
  <img src="imgs/image (3).png" alt="Exemplo visual da alteração da fonte">
  <img src="imgs/cabecalho1.png" alt="Interface do botão">

  <p>Ao clicar na área destacada, será exibida uma <strong>lista de opções de fontes</strong> disponíveis para o cabeçalho, permitindo que você escolha o estilo desejado. Por exemplo:</p>
  <img src="imgs/cabecalho2.png" alt="Lista de fontes">

  <p>Ao escolher a fonte desejada para o formulário, clique <strong>duas vezes sobre a opção selecionada</strong> para aplicá-la. A fonte do cabeçalho será imediatamente <strong>modificada</strong>. A seguir, um <strong>exemplo visual</strong> da área do cabeçalho que será alterada.</p>
  <img src="imgs/cabecalho3.png" alt="Botão ajuste de tamanho">

  <p>Para alterar o <strong>tamanho do texto do cabeçalho</strong>, clique <strong>duas vezes sobre o botão de ajuste de tamanho da fonte</strong>, conforme destacado na interface.</p>
  <img src="imgs/cabecalho4.png" alt="Botão ajuste de tamanho">

  <p>Clicando <strong>duas vezes sobre esse botão</strong>, será exibida uma <strong>aba contendo as opções de tamanho de fonte</strong>, permitindo ajustar o texto do cabeçalho conforme desejado.</p>
  <img src="imgs/cabecalho5.png" alt="Opções de tamanho de fonte">

  <p>Na lista suspensa, é possível selecionar o <strong>tamanho de fonte ideal</strong> para o cabeçalho. Para aplicar, clique <strong>duas vezes sobre o tamanho desejado</strong>; a modificação será imediatamente refletida no cabeçalho. A seguir, um <strong>exemplo visual</strong> da área do cabeçalho que será alterada.</p>
  <img src="imgs/cabecalho3.png" alt="Exemplo visual da alteração do tamanho">

  `,

  "navbar-pergunta": `
    <h1>Pergunta</h1>
    <p>Pode-se personalizar <strong>tanto a fonte das perguntas quanto o tamanho da letra</strong> no formulário. Para alterar a fonte das perguntas, clique sobre o <strong>botão de seleção de fonte</strong>, conforme destacado na interface.</p>
  <img src="imgs/pergunta1.png" alt="Botão de seleção de fonte">

  <p>Ao clicar sobre a <strong>área destacada</strong>, será exibida uma <strong>lista de opções de fontes</strong> disponíveis para as perguntas, permitindo que você escolha o estilo desejado. Por exemplo:</p>
  <img src="imgs/pergunta2.png" alt="Lista de fontes perguntas">

  <p>Ao selecionar a fonte desejada para o formulário, clique <strong>duas vezes sobre a opção escolhida</strong> para aplicá-la. A fonte da pergunta será imediatamente <strong>modificada</strong>. A seguir, um <strong>exemplo visual</strong> da área da pergunta que será alterada. Vale ressaltar que, ao alterar a fonte de uma pergunta, <strong>todas as outras perguntas do formulário serão ajustadas automaticamente</strong>.</p>
  <img src="imgs/pergunta3.png" alt="Exemplo visual da alteração da fonte">

  <p>Para alterar o <strong>tamanho do texto das perguntas</strong>, clique <strong>duas vezes sobre o botão de ajuste de tamanho da fonte</strong>, conforme destacado na interface.</p>
  <img src="imgs/pergunta4.png" alt="Botão ajuste tamanho fonte">

  <p>Pressionando <strong>duas vezes sobre esse botão</strong>, será exibida uma <strong>aba com as opções de tamanho de fonte</strong>, permitindo ajustar o texto das perguntas conforme desejado.</p>
  <img src="imgs/pergunta5.png" alt="Opções de tamanho de fonte">

  <p>Na lista suspensa, é possível escolher o <strong>tamanho de fonte ideal</strong> para as perguntas. Para aplicar a alteração, clique <strong>duas vezes sobre o tamanho desejado</strong>; a modificação será imediatamente refletida em <strong>todas as perguntas do formulário</strong>. A seguir, um <strong>exemplo visual</strong> da área das perguntas que será alterada.</p>
  <img src="imgs/pergunta6.png" alt="Exemplo visual da alteração do tamanho">
  `,

  "navbar-texto": `
    <h1>Texto</h1>
    <p>É possível personalizar tanto o tipo de fonte quanto o tamanho da letra dos textos. Para alterar a fonte, basta clicar no botão correspondente à seleção de fontes, conforme destacado a seguir:</p>
  <img src="imgs/texto1.png" alt="Botão de seleção de fontes">

  <p>Ao clicar em cima da área destacada, irá aparecer um monte de ideias de fontes para serem colocadas, como por exemplo:</p>
  <img src="imgs/texto2.png" alt="Lista de fontes disponíveis">

  <p>Ao selecionar a fonte desejada para o seu formulário, basta clicar uma vez sobre ela, e a escolha será aplicada automaticamente. Dessa forma, a fonte do texto será imediatamente modificada. A seguir, veja uma ilustração da parte do texto que será modificada:</p>
  <img src="imgs/texto3.png" alt="Exemplo visual da alteração da fonte">

  <p>Para alterar o tamanho do texto das perguntas, clique uma vez no botão de seleção de tamanho da fonte, conforme indicado a seguir:</p>
  <img src="imgs/texto4.png" alt="Botão de ajuste do tamanho da fonte">

  <p>Ao clicar sobre esse botão, será exibido um menu de opções:</p>
  <img src="imgs/texto5.png" alt="Menu de opções de tamanho">

  <p>Nesse menu, é possível escolher o tamanho de fonte mais adequado para os textos do formulário. Para isso, clique sobre o tamanho desejado; assim, a fonte de todos os textos do formulário será automaticamente modificada. A seguir, apresenta-se uma imagem da área dos textos que sofrerá a alteração:</p>
  <img src="imgs/texto6.png" alt="Exemplo visual da alteração do tamanho de fonte">
  `,
  "navbar-imagem-cabecalho": `
  <h3>### 2.2.2 Imagem do cabeçalho</h3>

  <p>Nesta seção, aprenderemos como inserir e substituir a imagem do cabeçalho. A imagem em questão está destacada na ilustração a seguir:</p>
  <img src="imgs/imgcabecalho1.png" alt="Imagem do cabeçalho">

  <p>Já existe uma imagem definida, mas é possível removê-la ou substituí-la. Para trocar a imagem, clique primeiramente na área destacada a seguir:</p>
  <img src="imgs/imgcabecalho2.png" alt="Área destacada para alterar imagem">

  <p>Para alterar a imagem, não clique no “X”, mas sim sobre a opção “Imagem enviada”. Ao fazer isso, será exibido o seguinte menu de opções:</p>
  <img src="imgs/imgcabecalho3.png" alt="Menu de opções de imagem">

  <p>Na seção <strong>“Temas”</strong>, é possível explorar diversos temas que contêm imagens relacionadas. Você pode selecionar uma dessas imagens para utilizá-la como a imagem do cabeçalho. Para isso, clique sobre a imagem desejada; em seguida, será exibido o botão <strong>“Enviar”</strong>, no qual você deve clicar caso queira definir a imagem como plano de fundo. O botão <strong>“Enviar”</strong> está destacado a seguir:</p>
  <img src="imgs/imgcabecalho4.png" alt="Botão Enviar imagem">

  <p>Ainda na seção de seleção de imagem para o cabeçalho, é possível acessar a aba <strong>Upload</strong> para enviar uma imagem personalizada. Clique na área destacada a seguir:</p>
  <img src="imgs/imgcabecalho5.png" alt="Área de Upload">

  <p>Ao clicar nessa área, será exibida a aba de <strong>Uploads</strong>:</p>
  <img src="imgs/imgcabecalho6.png" alt="Aba de Uploads">

  <p>Na aba <strong>Uploads</strong>, clique em <strong>“Procurar”</strong>, o que abrirá a seção de arquivos do seu computador, permitindo que você localize a imagem que deseja definir como fundo:</p>
  <img src="imgs/imgcabecalho7.png" alt="Procurar imagem">

  <p>Após localizar a imagem desejada, clique sobre ela para selecioná-la:</p>
  <img src="imgs/imgcabecalho8.png" alt="Selecionar imagem">

  <p>Depois de selecionar a imagem, clique no botão <strong>“Abrir”</strong> para defini-la como fundo:</p>
  <img src="imgs/imgcabecalho9.png" alt="Abrir imagem">

  <p>Após escolher a imagem desejada, será exibida a tela que permite ajustar o enquadramento correto do fundo:</p>
  <img src="imgs/imgcabecalho10.png" alt="Ajustar enquadramento">

  <p>Se tiver escolhido a imagem incorreta ou não quiser utilizá-la, clique em <strong>“Limpar”</strong>, conforme indicado abaixo:</p>
  <img src="imgs/imgcabecalho11.png" alt="Botão Limpar">

  <p>Quando a imagem estiver de acordo com o esperado, clique em <strong>“Concluído”</strong>, como mostrado abaixo, para aplicá-la como plano de fundo:</p>
  <img src="imgs/imgcabecalho12.png" alt="Botão Concluído">

  <p>Para remover a imagem, clique no ícone <strong>“X”</strong> localizado ao lado dela:</p>
  <img src="imgs/imgcabecalho13.png" alt="Remover imagem">
`,

  "navbar-decorar-formulario": `
  <h3>### 2.2.3 Decorar o formulário</h3>

  <p>Agora vamos para a etapa de <strong>personalização do formulário</strong>. Na seção <strong>Tema</strong>, é possível alterar as cores do layout. O sistema gera automaticamente uma paleta baseada na imagem de fundo (quando utilizada), mas também oferece a opção de escolher manualmente outra cor:</p>
  <img src="imgs/decorar1.png" alt="Paleta de cores">

  <p>Para selecionar uma cor diferente das recomendações do formulário, clique no ícone <strong>“+”</strong>, conforme destacado na imagem abaixo:</p>
  <img src="imgs/decorar2.png" alt="Ícone adicionar cor">

  <p>Ao clicar no ícone, será exibida a seguinte tela:</p>
  <img src="imgs/decorar3.png" alt="Tela de seleção de cor">

  <p>Você pode definir a cor de diferentes maneiras:</p>
  <ol>
    <li>Selecionando a cor pela <strong>linha</strong> e ajustando o tom desejado no <strong>quadrado</strong>.</li>
  </ol>
  <img src="imgs/decorar4.png" alt="Selecionar cor na linha e quadrado">

  <ol start="2">
    <li>Inserindo o <strong>código hexadecimal</strong> da cor desejada e clicando em <strong>“Adicionar”</strong>.</li>
  </ol>
  <img src="imgs/decorar5.png" alt="Código hexadecimal">

  <p>Não é possível adicionar ou personalizar cores específicas para o plano de fundo. No entanto, elas serão sempre exibidas automaticamente na paleta de cores gerada a partir da cor escolhida:</p>
  <img src="imgs/decorar6.png" alt="Paleta automática">
`,

  "navbar-modo-visualizacao": `
  <h3>### 2.2.4 Modo de Visualização</h3>

  <p>Ao clicar na área destacada (ícone de <strong>olho</strong>), uma nova aba será aberta no navegador, permitindo acessar o formulário no modo <strong>visualizador</strong>, onde é possível utilizar e testar suas funcionalidades como um usuário comum:</p>
  <img src="imgs/visualizacao1.png" alt="Modo visualização">

  <p>Conforme indicado na área destacada, o formulário está sendo exibido no <strong>modo de visualização</strong>:</p>
  <img src="imgs/visualizacao2.png" alt="Formulário em visualização">

  <p><strong>2.2.2.4.1 Sair</strong> - Ao clicar no ícone de <strong>seta</strong> destacado, você retornará à aba anterior de <strong>edição do formulário</strong>:</p>
  <img src="imgs/visualizacao3.png" alt="Sair da visualização">

  <p><strong>2.2.2.4.2 Modo que o usuário está</strong> - A área destacada indica se você está no <strong>modo de visualização</strong>. Caso não esteja, nada será exibido; caso contrário, a mensagem abaixo aparecerá:</p>
  <img src="imgs/visualizacao4.png" alt="Modo do usuário">

  <p><strong>2.2.2.4.3 Publicado ou não</strong> - A área destacada indica se o formulário está <strong>publicado</strong> ou não. No caso do nosso formulário, ele permanecerá sempre publicado, pois, uma vez publicado, não é possível reverter essa ação:</p>
  <img src="imgs/visualizacao5.png" alt="Publicado ou não">

  <p><strong>2.2.2.4.4 Link do Participante</strong> - Ao clicar em <strong>“Copiar link do participante”</strong>, será exibida a seguinte tela:</p>
  <img src="imgs/visualizacao6.png" alt="Copiar link participante">

  <img src="imgs/visualizacao7.png" alt="Tela link participante">

  <p>Essa tela permite que o usuário copie o link de duas maneiras:</p>
  <ul>
    <li><strong>2.2.2.4.4.1 URL normal</strong> - O usuário pode clicar em <strong>“Copiar”</strong>, copiando o link do participante para a área de transferência (Ctrl + V):</li>
  </ul>
  <img src="imgs/visualizacao8.png" alt="URL normal">

  <ul>
    <li><strong>2.2.2.4.4.1 URL curto</strong> - O usuário também pode marcar a opção <strong>“URL curto”</strong>:</li>
  </ul>
  <img src="imgs/visualizacao9.png" alt="URL curto">

  <p>Ao selecionar essa opção, o link do participante será automaticamente encurtado. Para copiá-lo para a área de transferência, clique em <strong>“Copiar”</strong> ou pressione <strong>Ctrl + C</strong> no teclado:</p>
  <img src="imgs/visualizacao10.png" alt="Copiar URL curto">

  <p><strong>2.2.2.4.5 Voltar à editar o formulário</strong> - Ao clicar na área destacada, o formulário será recarregado automaticamente, retornando à tela de <strong>edição</strong>:</p>
  <img src="imgs/visualizacao11.png" alt="Voltar para edição">
`,

  "navbar-desfazer-refazer": `
  <h3>### 2.2.5 Desfazer ação</h3>
  <p>Este ícone permite que o editor <strong>desfaça a última ação</strong>. Clique nele caso tenha cometido um erro e deseje corrigir:</p>
  <img src="imgs/desfazer.png" alt="Desfazer ação">

  <h3>### 2.2.5 Refazer ação</h3>
  <p>O ícone <strong>“Refazer”</strong> permite restaurar uma ação que foi desfeita. Por exemplo, se você utilizou o botão <strong>“Desfazer”</strong> e mudou de ideia, clique em <strong>“Refazer”</strong> para recuperar a ação anterior:</p>
  <img src="imgs/refazer.png" alt="Refazer ação">
`,

  "navbar-copiar-link": `
  <h3>### 2.2.6 Copiar link do participante</h3>
  <p>Ao clicar nesse ícone, será exibida a seguinte tela:</p>
  <img src="imgs/copiar1.png" alt="Tela copiar link">

  <p>Essa tela permite que o usuário copie o link de duas maneiras:</p>
  <ul>
    <li><strong>2.2.6.1 URL normal</strong> - O usuário pode clicar em <strong>“Copiar”</strong>, copiando o link do participante para a área de transferência (Ctrl + V):</li>
  </ul>
  <img src="imgs/copiar2.png" alt="URL normal">

  <ul>
    <li><strong>2.2.6.2 URL curto</strong> - O usuário também pode marcar a opção <strong>“URL curto”</strong>:</li>
  </ul>
  <img src="imgs/copiar3.png" alt="URL curto">

  <p>Ao selecionar essa opção, o link do participante será automaticamente encurtado. Para copiá-lo para a área de transferência, clique em <strong>“Copiar”</strong> ou pressione <strong>Ctrl + C</strong> no teclado:</p>
  <img src="imgs/copiar4.png" alt="Copiar link curto">
`,

  "navbar-compartilhar-formulario": `
  <h3> Compartilhar Formulário</h3>
  <p>Para compartilhar o formulário com outros editores, coordenadores ou representantes, clique no ícone destacado a seguir:</p>
  <img src="imgs/compartilhar1.png" alt="Ícone compartilhar formulário">

  <p>Ao clicar no ícone, será exibida a seguinte tela:</p>
  <img src="imgs/compartilhar2.png" alt="Tela compartilhar formulário">

  <p>Para incluir uma nova pessoa, o editor deve digitar o e-mail da pessoa desejada na caixa de texto destacada:</p>
  <img src="imgs/compartilhar3.png" alt="Digitar email">

  <p>Após digitar o e-mail da pessoa a ser adicionada, o editor deve definir o <strong>tipo de acesso</strong> que será concedido. Ao clicar na área destacada, será exibida uma nova tela onde essa escolha poderá ser realizada:</p>
  <img src="imgs/compartilhar4.png" alt="Definir tipo de acesso">

  <p>Na tela exibida, o editor deve escolher se a pessoa será <strong>editor</strong> ou <strong>participante</strong>. Além disso, é possível <strong>remover o acesso</strong> dessa pessoa ou definir uma <strong>data de validade</strong>, determinando até quando ela poderá editar ou responder ao formulário:</p>
  <img src="imgs/compartilhar5.png" alt="Escolher editor ou participante">

  <h4> Acesso como participante</h4>
  <p>Esse tipo de acesso é destinado aos <strong>usuários representantes</strong>, que precisam responder ao formulário. Para selecionar essa opção, clique sobre ela:</p>
  <img src="imgs/compartilhar6.png" alt="Acesso participante">

  <p>Para salvar a configuração, clique em <strong>“Salvar”</strong>:</p>
  <img src="imgs/compartilhar7.png" alt="Salvar participante">

  <h4> Acesso como editor</h4>
  <p>Esse tipo de acesso é destinado aos <strong>editores</strong>, que poderão modificar e gerenciar o formulário. Para selecionar essa opção, clique sobre ela:</p>
  <img src="imgs/compartilhar8.png" alt="Acesso editor">

  <p>Para salvar a configuração, clique em <strong>“Concluído”</strong>:</p>
  <img src="imgs/compartilhar9.png" alt="Concluído editor">

  <h4>Impor uma data de validade</h4>
  <p>É possível definir uma <strong>data de validade</strong> para o acesso da pessoa, determinando até quando ela poderá editar ou responder ao formulário. Para configurar, clique na opção correspondente e selecione a data desejada:</p>
  <img src="imgs/compartilhar10.png" alt="Selecionar data de validade">

  <p>Após clicar, o formulário adicionará automaticamente uma <strong>data de validade</strong>, definida para um mês após o dia da edição. Para alterar essa data, clique na área destacada:</p>
  <img src="imgs/compartilhar11.png" alt="Alterar data de validade">

  <p>Ao clicar, será exibida uma nova tela com um <strong>calendário</strong>. Para definir a data de validade, clique sobre o dia desejado:</p>
  <img src="imgs/compartilhar12.png" alt="Selecionar dia no calendário">

  <p>Para navegar entre os meses, basta clicar sobre os ícones destacados:</p>
  <img src="imgs/compartilhar13.png" alt="Navegar entre meses">

  <p>Para navegar entre os anos, basta clicar sobre o ícone destacado:</p>
  <img src="imgs/compartilhar14.png" alt="Navegar entre anos">

  <img src="imgs/compartilhar15.png" alt="Outro calendário">

  <p>Após escolher o dia, é possível definir o horário desejado clicando no ícone <strong>“Selecionar horário”</strong>, destacado abaixo:</p>
  <img src="imgs/compartilhar16.png" alt="Selecionar horário">

  <p>Ao clicar no ícone, será exibida a seguinte tela. Para definir o horário desejado, clique diretamente sobre ele:</p>
  <img src="imgs/compartilhar18.png" alt="Concluído data e horário">

  <p>Depois de selecionar a data e o horário desejados, clique em <strong>“Concluído”</strong> para salvar as alterações:</p>
  <img src="imgs/compartilhar19.png" alt="Remover data de validade">

  <p>Para remover a data de validade, clique no botão destacado:</p>
  <img src="imgs/compartilhar20.png" alt="Remover acesso">

  <h4>Remover acesso</h4>
  <p>Para <strong>remover o acesso</strong>, clique no botão destacado abaixo:</p>
  <img src="imgs/compartilhar21.png" alt="Salvar remoção acesso">

  <p>Para salvar a configuração, clique em <strong>“Salvar”</strong>:</p>
  <img src="imgs/compartilhar22.png" alt="Salvar remoção acesso">

  <h4>Link do Participante</h4>
  <p>Para compartilhar o link do participante, clique no botão destacado; o link será copiado para a <strong>área de transferência</strong> (Ctrl + V):</p>
  <img src="imgs/compartilhar23.png" alt="Link do participante">
`,



  "turma-cadastrar": `
  <h3>2.1.1 Adicionar novas turmas</h3>

  <p>Na <strong>Seção 2</strong>, na parte intitulada <strong>“Dados do Representante”</strong>, localize o card <strong>“Selecione a sua turma”</strong> e clique <strong>duas vezes</strong> sobre ele com o mouse para abrir a lista de opções disponíveis.</p>
  <img src="imgs/addTurma1.png" alt="Selecione a sua turma">
  
  <p>Desça até o final do card e clique em <strong>“Adicionar opção”</strong>, inserindo o <strong>nome da turma</strong> que deseja adicionar.</p>
  <img src="imgs/addTurma2.png" alt="Adicionar opção">
  
  <p>Após incluir a nova turma, prossiga para <strong>criar uma nova seção</strong> no formulário.</p>
  <img src="imgs/addTurma3.png" alt="Criar nova seção">
  
  <p>Clicando no botão destacado, será criada uma <strong>nova seção</strong>, que deve ser nomeada como <strong>“Professores e Unidades Curriculares – (Nome da turma recém-criada)”</strong>.</p>
  <img src="imgs/addTurma4.png" alt="Nova seção criada">
  
  <p>Adicione a <strong>descrição padrão</strong> de todas as seções.</p>
  <img src="imgs/addTurma5.png" alt="Descrição padrão das seções">
  
  <p>Volte ao card <strong>“Selecione a sua turma”</strong>, clique duas vezes sobre ele e, em seguida, clique em <strong>“Continuar para a próxima seção”</strong> para prosseguir com a configuração do formulário.</p>
  <img src="imgs/addTurma6.png" alt="Continuar para próxima seção">
  
  <p>Selecione a seção recém-criada para a turma nova; no exemplo, será <strong>“Ir para a seção 3 (Professores e Unidades Curriculares – MI77)”</strong>. Essa configuração fará com que o representante seja direcionado automaticamente para a seção correspondente à sua turma ao selecioná-la no formulário.</p>
  <img src="imgs/addTurma7.png" alt="Selecionar seção correspondente">
  
  <p>Em seguida, edite a seção <strong>“Professores e Unidades Curriculares”</strong> da turma recém-criada, assegurando que todas as informações estejam <strong>corretas e completas</strong>.</p>
  <img src="imgs/addTurma8.png" alt="Editar seção Professores e Unidades Curriculares">
  
  <p>Clicando no <strong>símbolo de adicionar pergunta</strong>, crie um novo card que permitirá ao representante <strong>selecionar o professor</strong> que ministrou a aula para a turma.</p>
  <img src="imgs/addTurma9.png" alt="Adicionar pergunta">
  
  <p>Na área destacada, insira a pergunta <strong>“Selecione o nome do professor:”</strong>, que será utilizada pelo representante para indicar o docente responsável pela aula.</p>
  <img src="imgs/addTurma10.png" alt="Pergunta selecionar professor">
  
  <p>Em seguida, na área destacada, insira os <strong>nomes dos professores</strong>, listando-os <strong>um abaixo do outro</strong>, para que o representante possa selecionar corretamente.</p>
  <img src="imgs/addTurma11.png" alt="Inserir nomes dos professores">
  
  <p>Após concluir esta etapa, <strong>duplique o card “Selecione o nome do professor”</strong> para criar o card <strong>“Selecione a unidade curricular”</strong>, mantendo o mesmo formato de seleção.</p>
  <img src="imgs/addTurma12.png" alt="Duplicar card">
  
  <p>Clique no botão de duplicar pergunta.</p>
  <img src="imgs/addTurma13.png" alt="Botão duplicar pergunta">
  
  <p>Troque o título do card para <strong>“Selecione a unidade curricular”</strong>.</p>
  <img src="imgs/addTurma14.png" alt="Alterar título do card">
  
  <p>Deixando o card nesse formato, procedemos à <strong>edição dos tópicos</strong>, substituindo-os pelos <strong>nomes das unidades curriculares</strong> que a turma possui ao longo do curso.</p>
  <img src="imgs/addTurma15.png" alt="Editar tópicos do card">
  
  <p>Em seguida, criaremos a <strong>seção de Frequência dos Alunos</strong>. Para isso, adicione uma <strong>nova seção</strong> ao formulário e nomeie-a como <strong>“Frequência dos Alunos – (nome da turma recém-criada)”</strong>.</p>
  <img src="imgs/addTurma16.png" alt="Nova seção Frequência dos Alunos">
  
  <p>Criamos a seção, agora vamos nomear e fazer as devidas alterações.</p>
  <img src="imgs/addTurma17.png" alt="Nomear seção">
  
  <p>Insira o <strong>título da seção</strong>, que seguirá o formato <strong>“Frequência dos Alunos – [nome da turma]”</strong>. No exemplo utilizado, será <strong>“Frequência dos Alunos – MI77”</strong>.</p>
  <img src="imgs/addTurma18.png" alt="Título da seção">
  
  <p>No <strong>campo de descrição</strong>, adicione uma breve instrução para orientar o representante sobre o preenchimento da seção. Ex.: <strong>“Selecione os alunos presentes na aula e os faltantes:”</strong>.</p>
  <img src="imgs/addTurma19.png" alt="Descrição da seção">
  
  <p>Adicione uma nova pergunta, defina o título e selecione o tópico <strong>grade de múltipla escolha</strong> para registrar presença e ausência dos alunos.</p>
  <img src="imgs/addTurma20.png" alt="Adicionar pergunta de frequência">
  
  <p>Configure duas colunas: <strong>Presente</strong> e <strong>Faltante</strong>, e adicione os nomes dos alunos da turma em cada linha.</p>
  <img src="imgs/addTurma21.png" alt="Configurar colunas e adicionar alunos">
  
  <p>Ao final da seção, clique no <strong>botão “Continuar para a próxima seção”</strong> para prosseguir com a configuração do formulário. Selecione a próxima seção correspondente à etapa de cadastro da aula.</p>
  <img src="imgs/addTurma22.png" alt="Continuar para próxima seção">



  
`,



  "turma-remover": `
  <h1>Remover Turma</h1>
  <p>Remover uma turma no sistema é um processo <strong>simples, rápido e direto</strong>, que pode ser necessário, por exemplo, quando a turma já se formou ou por outros motivos. A seguir, apresenta-se o <strong>passo a passo</strong> para realizar essa ação:</p>

  <p>Primeiramente, acesse a <strong>Seção 1 (topo do formulário)</strong> e remova a turma da <strong>lista de turmas disponíveis</strong> para seleção pelos representantes.</p>
  <img src="imgs/removerTurma1.png" alt="Remover turma da lista">

  <p>Em seguida, clique sobre o card <strong>“Selecione a sua turma”</strong> e, na opção correspondente, clique no <strong>“X”</strong> localizado ao lado para excluir a turma do formulário.</p>
  <img src="imgs/removerTurma2.png" alt="Excluir turma do card">

  <p>Para remover completamente a turma do sistema, é necessário também <strong>excluir suas demais seções</strong>. Para isso, acesse a seção <strong>“Professores e Unidades Curriculares”</strong> correspondente à turma e clique nos <strong>três pontinhos destacados</strong> para acessar as opções de exclusão.</p>
  <img src="imgs/removerTurma3.png" alt="Menu de opções de exclusão">

  <p>Clique em <strong>excluir seção</strong>.</p>
  <img src="imgs/removerTurma4.png" alt="Botão excluir seção">

  <p>Em seguida, será exibida uma <strong>janela de confirmação</strong>, informando que, ao excluir a seção, <strong>todos os cards contidos nela serão removidos</strong>. Como o objetivo é excluir a turma, basta clicar em <strong>OK</strong> para confirmar a ação.</p>
  <img src="imgs/removerTurma5.png" alt="Confirmação de exclusão">

  <p>Por fim, acesse a seção <strong>“Frequência dos Alunos”</strong> da turma que deseja excluir e repita o mesmo procedimento, garantindo que a turma seja <strong>removida completamente do formulário</strong>.</p>
`
  ,

  "usuario-perfil": `<h1>Gerenciar Perfil</h1><p>Aqui o usuário pode editar suas informações pessoais.</p>`,

  "coordenacao-visualizacao": `
  <h1>Coordenação - Visualização de Dados pela Equipe Pedagógica</h1>
  <p>A coordenação tem acesso somente aos dados, podendo visualizá-los da seguinte forma:</p>

  <p>
    Através do link 
      Pasta no Google Drive
    </a> 
    que contém as planilhas de todas as turmas. A coordenação pode procurar a turma através do nome que fica no final, já que todas as planilhas estão sendo salvas como 
    <em>“Respostas - Turma e nº da turma”</em>.
  </p>
  <img src="imgs/imagem1-coordencao.png" alt="Coordenacao">

  <p>Ao entrar na planilha a equipe pedagógica poderá visualizar os seguintes dados:</p>
  <ul>
    <li>Carimbo de data e hora – dia e a hora exata em que o representante respondeu ao formulário:</li>
    <img src="imgs/unnamed.png" alt="coordenaçao">

    <li>Endereço de e-mail que o representante utilizou para responder ao formulário:</li>
    <img src="imgs/imagem2-coordenacao.png" alt="Coordenacao">

    <li>Nome completo (sem apelidos ou abreviações) do representante da turma:</li>
    <img src="imgs/imagem3-coordenacao.png" alt="Coordenacao">

    <li>Turma do Representante: Sabemos que ao abrir a planilha, a equipe pedagógica já tem conhecimento de que turma o representante é, mas é esta pergunta que faz com que sejam separadas as planilhas por turma:</li>
    <img src="imgs/imagem4-coordenacao.png" alt="Coordenacao">

    <li>O nome do professor que estava lecionando:</li>
    <img src="imgs/imagem5-coordenacao.png" alt="Coordenacao">

    <li>A unidade curricular que o professor estava lecionando no período:</li>
    <img src="imgs/imagem6-coordenacao.png" alt="Coordenacao">

    <li>Os alunos que estavam presentes e os que não estavam presentes:</li>
    <img src="imgs/imagem7-coordenacao.png" alt="Coordenacao">
    <img src="imgs/imagem7.1-coordenacao.png" alt="Coordenacao">
    <img src="imgs/imagem7.2-coordenacao.png" alt="Coordenacao">

    <li>A data em que a aula ocorreu:</li>
    <img src="imgs/imagem8-coordenacao.png" alt="Coordenacao">

    <li>Horário que a aula começou:</li>
    <img src="imgs/imagem9-coordenacao.png" alt="Coordenacao">
    <li>Horário em que a aula terminou:</li>
    <img src="imgs/imagem10-coordenacao[.png" alt="Coordenacao">

    <li>Se a aula realmente aconteceu com o professor presente e conteúdo aplicado:</li>
    <img src="imgs/imagem11-coordenacao.png" alt="Coordenacao">

    <li>Se a aula realmente aconteceu, o que foi feito nela:</li>
    <img src="imgs/imagem12-coordenacao.png" alt="Coordenacao">

    <li>Observações adicionais (opcional):</li>
    <img src="imgs/imagem13-coordenacao.png" alt="Coordenacao">
  </ul>
`,

  "representantes-form": `
<h1>Representantes - Preenchimento do Formulário</h1>

<h2>Abrir o Formulário</h2>
<p>
  Podem abrir pelo link 
  <a href="https://forms.gle/tL9ERwWjQWZ3u2k48" target="_blank">
    Clique aqui
  </a> 
  ou também escaneando o QR Code.
</p>
<img src="imgs/representantes1.png" alt="Acesso ao formulário">

<h2>Preencher o Formulário</h2>
<p>
  Na primeira seção, o aluno deve selecionar o ícone destacado e aceitar o registro utilizando seu endereço de e-mail.
</p>
<img src="imgs/representantes2.png" alt="Login com e-mail">

<p>
  Após selecionar o ícone, em seguida, clicar em <strong>Avançar</strong> para prosseguir para a próxima seção.
</p>
<img src="imgs/representantes3.png" alt="Avançar seção inicial">

<p>
  Na seção seguinte, o representante deve preencher seu <strong>nome completo</strong> na área destacada.
</p>
<img src="imgs/representantes4.png" alt="Nome completo">

<p>
  Selecionar a <strong>turma</strong> clicando na área destacada correspondente. 
  Uma lista suspensa será aberta; o aluno deve procurar e selecionar sua turma.
</p>
<img src="imgs/representantes5.png" alt="Seleção de turma">
<img src="imgs/representantes6.png" alt="Avançar após turma">

<p>
  Após selecionar a turma, clicar em <strong>Avançar</strong> para continuar.
</p>
<img src="imgs/representantes7.png" alt="Seleção de professor">

<p>
  Na nova seção, o representante deve clicar em <strong>“Selecione o nome do professor”</strong> para abrir a lista suspensa e selecionar o professor responsável pela aula.
</p>
<img src="imgs/representantes8.png" alt="Seleção de disciplina">
<img src="imgs/representantes9.png" alt="Avançar após seleção de professor e disciplina">

<p>
  Em seguida, clicar em <strong>“Selecione a unidade curricular”</strong> e escolher a disciplina lecionada, utilizando o mesmo procedimento de lista suspensa.
</p>
<img src="imgs/representantes10.png" alt="Registro de presença">
<img src="imgs/representantes11.png" alt="Avançar após presença">

<p>
  Após selecionar os dois campos, os representantes devem clicar em <strong>Avançar</strong> para a próxima seção.
</p>

<p>
  Nesta seção, o representante deve registrar a <strong>presença e ausência</strong> dos alunos da turma.
</p>
<img src="imgs/representantes12.png" alt="Data da aula">

<p>
  Após preencher corretamente, clicar em <strong>Avançar</strong>.
</p>
<img src="imgs/representantes13.png" alt="Horário de início">

<h2>Cadastro da Aula</h2>
<p>
  O primeiro card que os representantes devem preencher é o de <strong>data da aula</strong>, clicando no ícone de calendário e selecionando o dia correspondente.
</p>
<img src="imgs/representantes14.png" alt="Horário de término">
<img src="imgs/representantes15.png" alt="Ocorrência da aula">

<p>
  Seguindo para o próximo tópico, vamos preencher o <strong>horário da aula</strong>, clicando na área destacada e informando a hora e os minutos em que a aula começou.
</p>
<img src="imgs/representantes16.png" alt="Descrição da aula">

<p>
  Seguindo o mesmo processo, preencher da mesma forma o <strong>horário de encerramento</strong> da aula.
</p>
<img src="imgs/representantes17.png" alt="Enviar formulário">

<p>
  Agora, o representante deve selecionar dentre as <strong>três opções</strong> aquela que melhor descreve a ocorrência da aula durante o período.
</p>
<img src="imgs/representantes18.png" alt="Ocorrência da aula">

<p>
  Agora, o aluno deve informar detalhadamente <strong>o que foi realizado na aula</strong>, incluindo conteúdos ensinados, atividades realizadas e avaliações aplicadas, se houver.
</p>
<img src="imgs/representantes19.png" alt="Descrição do que foi feito">

<p>
  Após preencher todas as seções, o representante deve clicar em <strong>Enviar</strong> para finalizar o registro.
</p>
<img src="imgs/representantes20.png" alt="Enviar formulário">

<p>
Durante todo o formulário, o representante vai ter três opções na parte inferior do formulário, que são elas:
</p>

<p>
1- Voltar: Serve para caso o representante queira voltar para a seção anterior:
</p>
<img src="imgs/representantes21.png" alt="Opçoes formulário">

<p>
2- Avançar: Serve para o representante avançar para a próxima seção após preencher todas as informações necessárias daquela seção.
</p>
<img src="imgs/representantes22.png" alt="Opçoes formulário">

<p>
3- Limpar formulário: Serve para que o representante possa limpar todas as informações que ele já preencheu no formulário.
</p>
<img src="imgs/representantes23.png" alt="Opçoes formulário">


`
};


/* ===== Função para trocar conteúdo com fade ===== */
function trocarConteudo(id) {
  if (!conteudo) return;
  conteudo.classList.remove('fade-in');
  conteudo.classList.add('fade-out');

  setTimeout(() => {
    conteudo.innerHTML = conteudos[id] || "<p>Conteúdo não encontrado.</p>";
    conteudo.classList.remove('fade-out');
    conteudo.classList.add('fade-in');
    // after content injection, ensure images are keyboard-focusable
    makeImagesFocusable();
  }, 300);
}

/* ===== Eventos nos menus ===== */
document.querySelectorAll('.sub-item').forEach(item => {
  item.addEventListener('click', () => {
    const id = item.getAttribute('data-id');
    trocarConteudo(id);
  });
});

/* ===== Sidebar toggle ===== */
if (menuToggle && sidebar) {
  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
  });
}

/* ===== Overlay behavior (delegation) ===== */
const overlay = createOverlay();

function createOverlay() {
  // Prefer using the overlay already present in HTML if any
  let ov = document.getElementById('img-overlay');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'img-overlay';
    ov.innerHTML = '<button id="close-overlay" aria-label="Fechar imagem">&times;</button><img id="overlay-img" alt="Visualização">';
    document.body.appendChild(ov);
  }
  // close handler
  ov.addEventListener('click', (e) => {
    // if click on backdrop (not the image), close
    const img = ov.querySelector('img');
    if (e.target === ov || e.target.id === 'close-overlay') {
      closeOverlay();
    }
  });
  return ov;
}

function openOverlay(src, alt) {
  const img = overlay.querySelector('img');
  img.src = src;
  img.alt = alt || 'Imagem';
  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
  // prevent page scroll
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
}

function closeOverlay() {
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  overlay.querySelector('img').src = '';
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
}

/* Use event delegation on the content container so dynamically injected images work */
if (conteudo) {
  conteudo.addEventListener('click', (e) => {
    const el = e.target;
    if (el && el.tagName === 'IMG') {
      // open overlay with clicked image
      openOverlay(el.src, el.alt || '');
    }
  });

  // keyboard accessibility: open on Enter/Space when image focused
  conteudo.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.tagName === 'IMG') {
      openOverlay(document.activeElement.src, document.activeElement.alt || '');
      e.preventDefault();
    }
  });
}

// Ensure images are focusable by keyboard for accessibility
function makeImagesFocusable() {
  if (!conteudo) return;
  conteudo.querySelectorAll('img').forEach(img => {
    img.setAttribute('tabindex', '0');
    img.classList.add('doc-image');
  });
}

// initial call for images already on page
makeImagesFocusable();

// close overlay with Esc
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeOverlay();
});
