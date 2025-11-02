$(document).ready(function() {
  console.log("jQuery is ready!");

  // Task 1
  $("#change-style").click(function() {
    $("#text-id").text("Changed via ID selector");
    $(".text-class").html("<b>Changed via class selector</b>");
    $("div").css({
      "color": "white",
      "background": "teal",
      "padding": "5px"
    });
  });

  // Task 2
  $("#hide-btn").click(() => $("#visibility-text").hide());
  $("#show-btn").click(() => $("#visibility-text").show());
  $("#toggle-btn").click(() => $("#visibility-text").toggle());

  // Task 3
  $("#fade-in").click(() => $("#fade-img").fadeIn());
  $("#fade-out").click(() => $("#fade-img").fadeOut());
  $("#fade-toggle").click(() => $("#fade-img").fadeToggle());

  // Task 4
  $("#slide-toggle").click(() => $("#panel").slideToggle());

  // Task 5
  $("#add-item").click(() => $("#item-list").append("<li>New Item</li>"));
  $("#remove-item").click(() => $("#item-list li:last").remove());

  // Task 6
  $("#change-img").click(() => {
  $("#attr-img").attr("src", "images/photo2.jpg");
});

  $("#change-link").click(() => $("#attr-link").attr("href", "https://astanait.edu.kz"));

  // Task 7
  $("#name-input").on("input", function() {
    $("#live-name").text($(this).val());
  });
  $("#email-input").on("input", function() {
    $("#live-email").text($(this).val());
  });

  // Task 8
  $("#animate-btn").click(function() {
    $("#box1").animate({
      width: "200px",
      height: "200px",
      left: "100px"
    }, 1000);
  });

  // Task 9
  $("#sequence-btn").click(function() {
    $("#box2")
      .animate({ left: "200px" }, 800)
      .animate({ top: "100px" }, 800)
      .animate({ width: "50px", height: "50px" }, 800)
      .animate({ left: "0", top: "0", width: "100px", height: "100px" }, 800);
  });

  // Task 10
  $("#combine-btn").click(function() {
    $("#box3").animate({
      opacity: 0.5,
      width: "150px",
      height: "150px",
      left: "100px"
    }, 1000);
  });

  // Task 11 – Accordion
  $(".section-title").click(function() {
    $(this).next(".section-content").slideToggle();
    $(".section-content").not($(this).next()).slideUp();
  });
});
