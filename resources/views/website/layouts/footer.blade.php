 <!-- Template Search End -->
  <script src="website/assets/jquery/jquery.min.js"></script>
  <script src="website/assets/bootstrap/js/bootstrap.bundle.js"></script>
  <script src="website/assets/swiper/swiper.min.js"></script>
  <script src="website/assets/nice-select/jquery.nice-select.min.js"></script>
  <script src="website/assets/validator.min.js"></script>
  <script src="website/assets/animation/wow.min.js"></script>
  <script src="website/js/app.js"></script>
  <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script>
$(window).on("scroll", function() {
  $('.number').each(function() {
    var $this = $(this);
    var countTo = $this.attr("data-count");

    if ($this.offset().top < $(window).scrollTop() + $(window).height() - 50 && !$this.hasClass('counted')) {
      $this.addClass('counted');
      $({ countNum: $this.text() }).animate(
        { countNum: countTo },
        {
          duration: 2000,
          easing: 'swing',
          step: function() {
            $this.text(Math.floor(this.countNum));
          },
          complete: function() {
            $this.text(this.countNum);
          }
        }
      );
    }
  });
});
</script>

</body>

</html>