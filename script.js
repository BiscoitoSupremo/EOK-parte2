// Ao carregar a página
window.onload = () => {
  document.getElementById('container').style.opacity = 1;
  
  // Toca o som de fundo em loop
  const bgAudio = document.getElementById('bg-audio');
  bgAudio.play().catch(() => {
    // caso o navegador bloqueie autoplay, o usuário precisará interagir antes
    console.log("Clique na tela para ativar o som de fundo");
  });
}

// Função ao escolher um símbolo
function chooseSymbol(el) {
  // Remove a classe de todos os símbolos
  document.querySelectorAll('.symbol').forEach(s => s.classList.remove('chosen'));
  
  // Marca o símbolo escolhido
  el.classList.add('chosen');
  
  // Mostra o convite
  document.getElementById('invite').style.display = 'block';
  
  // Toca o som do clique no símbolo
  document.getElementById('click-audio').currentTime = 0; // reinicia se estiver tocando
  document.getElementById('click-audio').play();
}

// Função ao aceitar o convite
function acceptInvite() {
  // Toca o som do botão de acender
  const acceptAudio = document.getElementById('accept-audio');
  acceptAudio.currentTime = 0;
  acceptAudio.play();

  // Mostra a cena final
  const finalScene = document.getElementById('final-scene');
  finalScene.classList.add('reveal');

  // Abre o WhatsApp após 4s
  setTimeout(() => {
    window.open(
      "https://wa.me/5519990030340?text=Foi%20dada%20minha%20assinatura.%20Estarei%20sob%20sua%20presença%20neste%20domingo",
      "_blank"
    );
  }, 4000);

  // Fecha a janela após 6s
  setTimeout(() => {
    window.close();
  }, 6000);
}
