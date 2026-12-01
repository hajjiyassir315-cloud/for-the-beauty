
// MESSAGE BUTTON
function showMessage() {
    document.getElementById('message').scrollIntoView({
      behavior: 'smooth'
    });
  }
  
  // FLOATING HEARTS
  const particles = document.getElementById('particles');
  
  function createHeart() {
    const heart = document.createElement('div');
  
    heart.className = 'particle';
    heart.innerHTML = Math.random() > 0.5 ? '❤' : '✦';
  
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (10 + Math.random() * 20) + 'px';
    heart.style.animationDuration = (5 + Math.random() * 7) + 's';
  
    particles.appendChild(heart);
  
    setTimeout(() => heart.remove(), 12000);
  }
  
  setInterval(createHeart, 350);
  
  
  // YOUTUBE MUSIC
  let player;
  let musicPlaying = false;
  
  function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
      height: '0',
      width: '0',
      videoId: 'wgXToIp_460',
      playerVars: {
        autoplay: 0,
        controls: 0,
        playsinline: 1
      }
    });
  }
  
  const musicBtn = document.getElementById('musicBtn');
  
  musicBtn.addEventListener('click', () => {
    if (!player || typeof player.playVideo !== 'function') {
      musicBtn.textContent = '♫ LOADING...';
      return;
    }
  
    if (!musicPlaying) {
      player.playVideo();
  
      musicBtn.textContent = '♫ MUSIC ON';
      musicBtn.classList.add('playing');
  
      musicPlaying = true;
    } else {
      player.pauseVideo();
  
      musicBtn.textContent = '♫ MUSIC OFF';
      musicBtn.classList.remove('playing');
  
      musicPlaying = false;
    }
  });
  