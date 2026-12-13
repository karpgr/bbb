const student = {
  surname: "ня",
  name: "ня",
  patronymic: "ня",
  group: "ня"
};

document.getElementById("surname").addEventListener("click", function () {
  alert("Ура");
});
document.getElementById("name").addEventListener("click", function () {
  alert("Ура");
});
document.getElementById("patronymic").addEventListener("click", function () {
  alert("Ура");
});
function toggleSubmenu(event) {
  event.preventDefault();
  const submenu = event.currentTarget.nextElementSibling;
  submenu.classList.toggle("open");
}
document.querySelectorAll(".menu-link").forEach(function (link) {
  link.addEventListener("click", toggleSubmenu);
});