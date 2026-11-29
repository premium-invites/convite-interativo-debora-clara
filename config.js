/* ===========================================================================
   PREMIUM INVITES STUDIO — CONFIG.JS MESTRE v1.3 — EDITOR + PREVIEW SEM ACTIONS
   PARA NOVO CLIENTE: edite SOMENTE este config.js e substitua as artes.
   NÃO precisa editar o index.html e NÃO coloque nome do repositório aqui.

   Passos rápidos:
   1) Dados, links e WhatsApp.
   2) Ativar/desativar telas em funcionalidades.
   3) Trocar os arquivos da pasta assets/ (mesmos nomes).
   4) Se os botões já estiverem desenhados na arte, use estilo "invisivel".
   5) Para ajustar POSIÇÕES e APARÊNCIA, abra o site com ?editor=1.
   6) No editor, use "Somente área de clique" para botões já desenhados na arte.
   7) Copie os dois blocos (hotspots e aparenciaBotoes) gerados pelo editor.
   8) WhatsApp: troque assets/preview-whatsapp.jpg (JPEG 1200x630).
      Publicando por GitHub Pages (Deploy from a branch), as tags são geradas pelo Jekyll.
      O endereço do repositório é detectado automaticamente; não edite o index.html.
   =========================================================================== */
window.CONFIG = {
  // 1. IDENTIDADE DO EVENTO
  nome: "Débora Clara",
  idade: "XV",
  dataEvento: "2027-07-03T19:30:00-03:00", // ISO com fuso do local do evento
  local: "Nome do espaço",

  // 2. CONTATOS E LINKS (substituir os exemplos, não reutilizar dados de clientes)
  whatsapp: {
    numero: "+558387050203", // DDI + DDD + número, APENAS DÍGITOS, ex.: 5588999999999
    mensagem: "Olá! Gostaria de confirmar minha presença no aniversário da Débora."
  },
  mapa: "https://www.google.com/maps/place/Vinttage+Casa+de+Eventos/@-7.1637195,-34.8692528,17z/data=!4m10!1m2!2m1!1sVinttage+Casa+de+Eventos!3m6!1s0x7ace9cfa13c71a5:0x49583301bfb4c765!8m2!3d-7.1637649!4d-34.8692134!15sChhWaW50dGFnZSBDYXNhIGRlIEV2ZW50b3NaGiIYdmludHRhZ2UgY2FzYSBkZSBldmVudG9zkgEWZnVuY3Rpb25fcm9vbV9mYWNpbGl0eZoBRENpOURRVWxSUVVOdlpFTm9kSGxqUmpsdlQycGtkMVZYVmxOVFJ6Rk9WbXBGTkZoNlVYaGlNbXhhVVZaU1RHVkhZeEFC4AEA-gEECEAQSA!16s%2Fg%2F11k9fh4mfp?hl=pt-BR&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D", // URL completa do Google Maps
  contatoStudio: {
    numero: "+5588988692212", // WhatsApp do estúdio para o pop-up Info
    mensagem: "Olá! Vim pelo convite da Débora e gostaria de conhecer os convites da Premium Invites."
  },
  album: {
    ativo: false, // true APENAS quando o álbum tiver sido contratado
    link: "album/" // caminho relativo: funciona em qualquer repositório GitHub Pages
  },

  // 3. ATIVAR OU DESATIVAR FUNÇÕES
  // INFO é SEMPRE ATIVO por padrão e não precisa estar aqui.
  funcionalidades: {
    carta: true,
    video: true,       // requer assets/video.mp4
    musica: true,      // requer assets/musica.mp3
    confirmar: true,
    localizacao: true,
    manual: true,
    dresscode: true,
    presentes: true,
    contagem: false,
    pix: true
  },

  // 4. ARQUIVOS DAS ARTES (troque-os preservando os nomes para facilitar)
  artes: {
    carta: "assets/carta.webp",
    principal: "assets/principal.webp",
    manual: "assets/manual.webp",
    dresscode: "assets/dresscode.webp",
    presentes: "assets/presentes.webp",
    info: "assets/info.webp",
    musica: "assets/musica.mp3",
    video: "assets/video.mp4",
    previewWhatsApp: "assets/preview-whatsapp.jpg" // arquivo para compartilhar como imagem
  },

  // PRÉVIA DO WHATSAPP: o Jekyll do GitHub Pages prepara as metatags
  // no HTML publicado, sem Actions ou configurações extras por cliente.
  // Nome técnico da imagem: assets/preview-whatsapp.jpg (1200x630 JPEG).
  // O título da prévia usa o NOME DO REPOSITÓRIO e a descrição é padronizada.
  // Nome, WhatsApp e links do convite continuam neste config.js.

  // 5. APARÊNCIA — APENAS CORES E EFEITOS, ARTES SÃO LIVRES
  tema: {
    corFundo: "#0d1b35",
    corDestaque: "#d4adce",
    corTexto: "#ffffff",
    vidro: "rgba(255,255,255,.17)",
    bordaVidro: "rgba(255,255,255,.55)"
  },
  principal: {
    // "invisivel" = áreas clicáveis sobre botões desenhados na própria arte.
    // "glass" = mostra botões Liquid Glass gerados pelo index.html.
    estiloBotoes: "invisivel", // padrão do MASTER: botões já desenhados na arte
    // "automatico" organiza 3, 4 ou 5 botões; "manual" usa posições abaixo.
    layout: "manual", // obrigatório para posições arrastadas no ?editor=1
    mostrarRotulos: true,
    tamanhoGlass: 23, // % de largura; sempre quadrado visual
    topoGlass: 61,    // % de altura onde começa o grupo de botões
    infoEstilo: "invisivel" // botão i continua CLICÁVEL, mas só a arte é visível
  },

  // 6. CONTAGEM REGRESSIVA
  contagem: {
    textoFinal: "A festa começou!",
    corTexto: "#ffffff"
  },

  // 7. PIX (botão em tela de presentes ou na página principal)
  pix: {
    chave: "83991259177", // somente se funcionalidade pix estiver ativa
    tela: "presentes", // "presentes" ou "principal"
    texto: "Copiar chave Pix"
  },

  // 8. MÚSICA E VÍDEO
  midia: {
    volume: 0.5,
    videoMudo: true,
    mostrarPularVideo: true
  },

  // 9. ÁREAS CLICÁVEIS - PORCENTAGEM DE 0 a 100 DA ARTE 9:16
  // Com layout automático, as posições principais são geradas conforme as
  // funcionalidades ativas. Com layout manual, vale o que está abaixo.
  // O editor ?editor=1 permite ARRASTAR e REDIMENSIONAR, depois COPIAR O CÓDIGO.
  // Nenhuma destas posições precisa ser alterada para os botões Glass automáticos.
  hotspots: {
  "confirm": {
    "left": 16.57,
    "top": 60.72,
    "width": 16.96,
    "height": 9.86
  },
  "map": {
    "left": 40.86,
    "top": 60.17,
    "width": 18.29,
    "height": 10.82
  },
  "gift": {
    "left": 65.14,
    "top": 60.39,
    "width": 18.29,
    "height": 9.97
  },
  "dress": {
    "left": 26.81,
    "top": 73.79,
    "width": 19.24,
    "height": 11.14
  },
  "manual": {
    "left": 53.95,
    "top": 73.79,
    "width": 19.24,
    "height": 11.36
  },
  "info": {
    "left": 44.95,
    "top": 88.54,
    "width": 10.1,
    "height": 6
  },
  "album": {
    "left": 38,
    "top": 80,
    "width": 24,
    "height": 13.5
  },
  "pix": {
    "left": 18.24,
    "top": 76.36,
    "width": 63.33,
    "height": 6.46
  },
  "voltarManual": {
    "left": 31.52,
    "top": 88,
    "width": 37.35,
    "height": 6.46
  },
  "voltarDress": {
    "left": 31.52,
    "top": 89.07,
    "width": 37.54,
    "height": 6.46
  },
  "voltarPresentes": {
    "left": 31.14,
    "top": 90.36,
    "width": 37.53,
    "height": 5.07
  },
  "contatoInfo": {
    "left": 38.17,
    "top": 70.71,
    "width": 54.89,
    "height": 7.5
  },
  "fecharInfo": {
    "left": 84,
    "top": 3,
    "width": 12,
    "height": 9
  },
  "contador": {
    "left": 20,
    "top": 46,
    "width": 60,
    "height": 9
  }
},

  // 10. COMO APARECEM BOTÕES DENTRO DAS ARTES (Voltar/Pix/Contato)
  // Se a arte já tiver "Voltar" desenhado, deixe falso.
  botoesNasArtes: {
    mostrarVoltar: false,
    mostrarPix: false,
    mostrarContatoInfo: false,
    mostrarFecharInfo: false
  },

  // 11. VISUAL INDIVIDUAL DE CADA BOTÃO (NÃO DESATIVA O CLIQUE)
  // "invisivel" = área clicável transparente sobre o botão pintado na arte.
  // "glass" = o navegador desenha o botão com efeito Liquid Glass.
  // "utilitario" = botão simples visível (bom para "Voltar" e "Copiar Pix").
  // Você pode alterar cada valor AQUI ou pelo editor ?editor=1.
  aparenciaBotoes: {
  "confirm": "invisivel",
  "map": "invisivel",
  "gift": "invisivel",
  "dress": "invisivel",
  "manual": "invisivel",
  "album": "invisivel",
  "info": "invisivel",
  "pix": "invisivel",
  "voltarManual": "invisivel",
  "voltarDress": "invisivel",
  "voltarPresentes": "invisivel",
  "contatoInfo": "invisivel",
  "fecharInfo": "glass"
},

  // 12. TEXTOS
  textos: {
    abrir: "Toque para abrir",
    confirmar: "Confirmar presença",
    localizacao: "Localização",
    manual: "Manual do convidado",
    dresscode: "Dress code",
    presentes: "Presentes",
    album: "Álbum digital",
    info: "Informações",
    voltar: "Voltar",
    pularVideo: "Pular vídeo"
  }
};
