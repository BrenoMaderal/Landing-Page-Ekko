document.addEventListener("DOMContentLoaded", function() {
    let caixasMenu = document.querySelectorAll('.header-menu'); 
    let sidebar = document.querySelector('.sidebar');
    let overlay = document.querySelector('.overlay');
    let btnFechar = document.querySelector('.fechar-menu');

    function alternarMenu() {
        document.querySelectorAll('.menu').forEach(function(icone) {
            icone.classList.toggle('menu-active');
        });
        btnFechar.classList.toggle('menu-active'); 
        sidebar.classList.toggle('active'); 
        overlay.classList.toggle('active'); 
    }
    caixasMenu.forEach(function(caixa) {
        caixa.addEventListener("click", alternarMenu);
    });
    btnFechar.addEventListener("click", alternarMenu);
    overlay.addEventListener("click", alternarMenu);
});

const swiper = new Swiper('.mySwiper', {
  
  slidesPerView: 1.5,
  spaceBetween: 30, 
  grabCursor: true,
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    576: {
      slidesPerView: 3,
    },
    768: {
      slidesPerView: 4,
    },
    992: {
      slidesPerView: 5,
    }
  }
});

const swiperBotoes = new Swiper('.swiper-botoes', {
  slidesPerView: 'auto', 
  spaceBetween: 7,     
  freeMode: true,         
});

function mudarAba(elementoClicado) {

  document.querySelectorAll('.btn-tab').forEach(function(botao) {
    botao.classList.remove('ativo');
  });
  elementoClicado.classList.add('ativo');
  const index = Array.from(elementoClicado.parentNode.children).indexOf(elementoClicado);
  swiperBotoes.slideTo(index);
}