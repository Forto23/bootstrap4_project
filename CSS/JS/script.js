$(document).ready(function() {
  // Highlight Movie Deals card on hover
  $(".deal-card").hover(
    function() {
      $(this).addClass("shadow-lg");
    },
    function() {
      $(this).removeClass("shadow-lg");
    }
  );

  // Sign-up form submit action
  $("form").submit(function(e) {
    e.preventDefault(); // Prevent actual submission
    alert("Thank you for signing up, " + $("#firstName").val() + "!");
    // Optionally, reset the form
    $(this)[0].reset();
  });
});
