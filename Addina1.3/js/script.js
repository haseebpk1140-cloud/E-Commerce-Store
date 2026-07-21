
  $('.owl-carousel').owlCarousel({
    loop: true,
    margin: 15,
    autoplayTimeout: 2000,
    nav: false,
    autoplay: true,
    dots: false,
    responsive:{
      0:{ items:1 },
      576:{ items:2 },
      768:{ items:3 },
      992:{ items:4 }
    }
  });


  $('.blog-owl').owlCarousel({
    loop: true,
    margin: 15,
    autoplayTimeout: 2000,
    nav: false,
    autoplay: true,
    dots: false,
    responsive:{
      0:{ items:1 },
      576:{ items:1 },
      768:{ items:1 },
      992:{ items:1 }
    }
  });
  function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.querySelector('.toggle-btn');
    sidebar.classList.toggle('collapsed');
    toggleBtn.classList.toggle('collapsed');
}
  
  