// Parallax simple pour .hero_bg_box
$(window).on('scroll', function() {
  var scrolled = $(window).scrollTop();
  $('.hero_bg_box img').css('transform', 'translateY(' + (scrolled * 0.3) + 'px) scale(1.1)');
});
