function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function showMessage() {
  document.getElementById("msg").innerText =
    "Message sent successfully!";
  return false;
}
