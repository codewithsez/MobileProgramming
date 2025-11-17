// web.js
$(document).ready(function () {

    // ---------- NAVIGATION MENU ----------
    const $navLinks = $("#navLinks");
    const $hamburger = $("#hamburgerBtn");

    $hamburger.click(function () {
        $navLinks.stop(true, true).slideToggle(300);
    });

    function onResize() {
        if ($(window).width() > 700) {
            $navLinks.show().css("display", "flex");
        } else {
            $navLinks.hide().css("display", "block");
        }
    }

    onResize();
    $(window).on("resize", onResize);

    // ---------- BOX ANIMATION ----------
    let animating = false;
    let toggleColor = false;

    $("#animateBtn").click(function () {
        if (animating) return;
        animating = true;
        $("#animateBtn").prop("disabled", true);

        const $box = $("#box");

        $box.css({
            left: $box.css("left") || "0px",
            width: $box.width(),
            height: $box.height(),
            opacity: 1
        });

        const colorA = "#ffcce0"; // soft pink
        const colorB = "#ff9fc6"; // darker pastel

        $box
            .animate({ left: "+=200px" }, 1500)           // move right
            .animate({ width: "300px", height: "300px" }, 1500) // grow
            .queue(function (next) {
                // color swap
                $box.css("background", toggleColor ? colorA : colorB);
                toggleColor = !toggleColor;
                next();
            })
            .animate({ opacity: 0.3, width: "120px", height: "120px" }, 1500) // shrink + fade
            .animate({
                left: "0px",
                width: "200px",
                height: "200px",
                opacity: 1,
                background: colorA
            }, 1500, function () {
                animating = false;
                $("#animateBtn").prop("disabled", false);
            });
    });

});
