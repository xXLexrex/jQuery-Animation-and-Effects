
$(document).ready(function() {

    // Hide newsletter form when page loads
    $("#newsSignup").hide();

    // Newsletter signup link
    $("#signuplink").click(function(event) {

        event.preventDefault();

        $("#newsSignup").slideToggle();

        if ($("#openclose").text() == "+") {
            $("#openclose").text("-");
        } else {
            $("#openclose").text("+");
        }

    });

    // Slogan hover effects
    $("#slogan").hover(

        function() {

            $(this).fadeOut("normal", "linear", function() {

                $(this).text("Hand Picked Just for You");

                $(this).fadeIn("slow", "swing");

            });

        },

        function() {

            $(this).fadeOut("fast", "swing", function() {

                $(this).text("The Power of Flowers");

                $(this).fadeIn("slow", "linear");

            });

        }

    );

    // Animate rose when page loads
    $("#rose").animate(
        {
            right: "100px",
            opacity: 1
        },
        3000,
        "swing"
    );

    // Newsletter form submission
    $("#newsSignup").submit(function(event) {

        alert("Thank you for registering");

        $("#newsSignup").hide();

        $("#signuplink").fadeTo("slow", 0.3);

        event.preventDefault();

    });

});
