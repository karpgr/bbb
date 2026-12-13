function message(m){
  alert(m);
}

function showSubmenu(id){
  var sub = document.getElementById(id);
  if (sub.style.display == "block") {
    sub.style.display = "none";
  } else {
    sub.style.display = "block";
  }
}