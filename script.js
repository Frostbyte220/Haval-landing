$(document).ready(function () {
  

  $('.card__colors .color-dot').on('click', function () {
    const $this = $(this);
    const $card = $this.closest('.card'); 
    const newImgSrc = $this.data('car-img'); 


    $card.find('.color-dot').removeClass('active');
    $this.addClass('active');

   
    const $img = $card.find('.js-card-img');
    
    $img.fadeOut(150, function () {
      $img.attr('src', newImgSrc).fadeIn(150);
    });
  });

});