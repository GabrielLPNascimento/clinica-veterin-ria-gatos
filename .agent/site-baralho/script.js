document.addEventListener('DOMContentLoaded', () => {
    // 1. Reveal Elements on Scroll (Apple style Fade-in)
    const fadeElements = document.querySelectorAll('section, .features-text');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.25
    };

    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Parar de observar depois de exibir a primeira vez
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => fadeInObserver.observe(el));

    // 2. Advanced 3D Mouse Parallax effect on Cards (Desktop only)
    const cardsContainer = document.querySelector('.features');
    const cards = document.querySelectorAll('.card');

    // Somente executar efeitos avançados visuais em resoluções maiores e sem prefers-reduced-motion
    const mediaQuery = window.matchMedia("(min-width: 800px) and (prefers-reduced-motion: no-preference)");

    if (mediaQuery.matches) {
        cardsContainer.addEventListener('mousemove', (e) => {
            const containerRect = cardsContainer.getBoundingClientRect();
            
            // Mouse tracking position relative to the center of the viewport
            const centerX = containerRect.left + containerRect.width / 2;
            const centerY = containerRect.top + containerRect.height / 2;
            
            // Calc deltas - divided by smoothing factor
            const mouseX = (e.clientX - centerX) * 0.05;
            const mouseY = (e.clientY - centerY) * 0.05;

            // Apply specific 3D rotations based on mouse cursor position
            cards[0].style.transform = `
                translateY(${mouseY}px) 
                translateX(${mouseX}px) 
                rotate(-10deg) 
                rotateY(${15 + mouseX * 0.5}deg)
                rotateX(${-mouseY * 0.5}deg)
                translateZ(-50px)
            `;
            
            cards[1].style.transform = `
                translateX(-50%) 
                translateY(${mouseY * 1.5}px) 
                translateX(${mouseX * 1.5}px) 
                scale(1.1)
                rotateY(${mouseX * 0.8}deg)
                rotateX(${-mouseY * 0.8}deg)
                translateZ(50px)
            `;
            
            cards[2].style.transform = `
                translateY(${mouseY * 0.8}px) 
                translateX(${mouseX * 0.8}px) 
                rotate(15deg) 
                rotateY(${-20 + mouseX * 0.4}deg)
                rotateX(${-mouseY * 0.4}deg)
                translateZ(-30px)
            `;
        });

        // Quando o mouse sai da seção, restaurar ao CSS keyframes
        cardsContainer.addEventListener('mouseleave', () => {
            cards.forEach(card => card.style.transform = ''); // Clears JS inline style
            
            // Re-ativa as animações CSS
            cards[0].style.animation = 'float1 7s ease-in-out infinite';
            cards[1].style.animation = 'float2 6s ease-in-out infinite 0.5s';
            cards[2].style.animation = 'float3 8s ease-in-out infinite 1s';
        });
        
        // Quando entra, desliga a animação padrão CSS para o Javascript assumir fluentemente
        cardsContainer.addEventListener('mouseenter', () => {
            cards.forEach(card => {
                // Remove the looping animation immediately to allow inline transform to take over
                card.style.animation = 'none';
            });
        });
    }
});

// ==============================================
// 💜 LÓGICA JAVASCRIPT ISOLADA E OTIMIZADA PARA KUROMI DECK
// ==============================================
(function() {
  
  // 1. EFEITO NAVBAR SCROLL E CRIAÇÃO DO MENU MOBILE
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    });

    // Criação Dinâmica do Hamburger Menu
    if (!document.querySelector('.k-hamburger')) {
      const hamburger = document.createElement('div');
      hamburger.className = 'k-hamburger';
      hamburger.innerHTML = '<span></span><span></span><span></span>';
      
      const menu = document.createElement('div');
      menu.className = 'k-mobile-menu';
      menu.innerHTML = `
        <a href="#video">Em Ação</a><a href="#details">Detalhes</a>
        <a href="#reviews">Avaliações</a>
        <a href="https://wa.me/5511943391500?text=Olá,%20gostaria%20de%20adquirir%20o%20Baralho%20Kuromi!" class="k-mobile-btn">Comprar Agora</a>
      `;
      document.body.appendChild(menu);
      navbar.appendChild(hamburger);

      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        menu.classList.toggle('active');
        document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
      });

      menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          hamburger.classList.remove('active');
          menu.classList.remove('active');
          document.body.style.overflow = '';
        });
      });
    }
  }

  // 2. LÓGICA DE ABAS (SEÇÃO 1)
  const tabs = document.querySelectorAll('.k-tab-btn');
  const panels = document.querySelectorAll('.k-video-panel');
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      // 1. Resetar vídeos das outras abas (parar áudio)
      panels.forEach(p => {
        const iframe = p.querySelector('iframe');
        if (iframe && p.classList.contains('active')) {
          const src = iframe.src;
          iframe.src = ''; // Remove o src momentaneamente
          iframe.src = src; // Re-coloca o src para carregar o player do zero (parado)
        }
        p.classList.remove('active');
      });

      // 2. Ativar aba atual
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      if (panels[index]) panels[index].classList.add('active');
    });
  });

  // 3. STORYTELLING SCROLL (SEÇÃO 2)
  const track = document.querySelector('.k-story-section');
  const deck = document.getElementById('k-deck');
  const txtBlocks = document.querySelectorAll('.k-text-block');
  const dots = document.querySelectorAll('.k-dot');

  if(track && deck) {
    window.addEventListener('scroll', () => {
      const rect = track.getBoundingClientRect();
      const trackHeight = Math.max(1, rect.height - window.innerHeight);
      let progress = 0;
      
      // Mapeia o progresso do top da div até o final do scroll permitido para ela
      if (rect.top <= 0) {
        progress = Math.max(0, Math.min(1, -rect.top / trackHeight));
      }

      // Calcula etapa entre 0, 1 e 2
      const step = Math.min(2, Math.floor(progress * 3));

      // Atualiza classe Estado 3D
      deck.className = 'k-deck-wrapper state-' + (step + 1);

      // Atualiza elementos de Texto e Indicadores de Progresso
      txtBlocks.forEach((b, i) => b.classList.toggle('active', i === step));
      dots.forEach((d, i) => d.classList.toggle('active', i === step));
    });
  }

})();
