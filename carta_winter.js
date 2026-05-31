$(document).ready(function () {

  var envelope = $("#envelope");
  var btn_open = $("#open");
  var btn_reset = $("#reset");

  let currentPage = 0;

  envelope.click(function () {
    openEnvelope();
  });

  btn_open.click(function () {
    openEnvelope();
  });

  btn_reset.click(function () {
    closeEnvelope();
  });

  function openEnvelope() {

    envelope.addClass("open").removeClass("close");

    setTimeout(function () {
      $("#click-message").removeClass("hidden");
    }, 800);

  }

  function closeEnvelope() {

    envelope.addClass("close").removeClass("open");

    $("#click-message").addClass("hidden");
    $("#reader").addClass("hidden");

    $(".envlope-wrapper").fadeIn(400);

  }

  function showPage(index) {

    $(".page").removeClass("active");

    $(".page").eq(index).addClass("active");

    if (index === 0) {
      $("#prev-page").hide();
    } else {
      $("#prev-page").show();
    }

    if (index === $(".page").length - 1) {
      $("#next-page").hide();
    } else {
      $("#next-page").show();
    }

  }

  $("#preview-letter").click(function () {

    if (!envelope.hasClass("open"))
      return;

    $("#click-message").addClass("hidden");

    $(".envlope-wrapper").fadeOut(400);

    $("#reader").removeClass("hidden");

    currentPage = 0;

    showPage(currentPage);

    document
      .getElementById("reader")
      .scrollIntoView({
        behavior: "smooth"
      });

  });

  $("#next-page").click(function () {

    if (currentPage < $(".page").length - 1) {

      currentPage++;

      showPage(currentPage);

    }

  });

  $("#prev-page").click(function () {

    if (currentPage > 0) {

      currentPage--;

      showPage(currentPage);

    }

  });

});