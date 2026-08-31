(function () {
  var form = document.getElementById("involve-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = (form.elements.namedItem("name").value || "").trim();
    var email = (form.elements.namedItem("email").value || "").trim();
    var gifts = (form.elements.namedItem("gifts").value || "").trim();
    var hours = (form.elements.namedItem("hours").value || "").trim();

    var lines = [
      "GSTT volunteer interest",
      "",
      "Name: " + name,
      "Email: " + email,
      "Gifts: " + gifts,
      "Hours: " + hours,
    ];

    var subject = encodeURIComponent("GSTT — join the squad");
    var body = encodeURIComponent(lines.join("\n"));
    window.location.href = "mailto:treysugg@gmail.com?subject=" + subject + "&body=" + body;

    var status = document.getElementById("form-status");
    if (status) {
      status.hidden = false;
      status.textContent =
        "Your mail app should open with this note addressed to treysugg@gmail.com. If it does not, write that address directly.";
    }
  });
})();
