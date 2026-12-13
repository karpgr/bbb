const student = {
  surname: "Грищук",
  name: "Ульяна",
  patronymic: "Станиславовна",
  group: "ЖМК-201"
};

document.getElementById("surname").addEventListener("click", function () {
  alert("Грищук" + student.surname);
});
document.getElementById("name").addEventListener("click", function () {
  alert("Ульяна" + student.name);
});
document.getElementById("patronymic").addEventListener("click", function () {
  alert("Станиславовна" + student.patronymic + ", ЖМК-201" + student.group);
});
function toggleSubmenu(event) {
  event.preventDefault();
  const submenu = event.currentTarget.nextElementSibling;
  submenu.classList.toggle("open");
}
document.querySelectorAll(".menu-link").forEach(function (link) {
  link.addEventListener("click", toggleSubmenu);
});