
document.getElementById("menu-btn").addEventListener("click", function () {
  document.getElementById("mobile-menu").classList.toggle("hidden");
});




document.addEventListener("DOMContentLoaded", function () {
  const text = "Empowering Pakistan’s Freelancers & Developers";
  const speed = 100; 
  let i = 0;

  function typeWriter() {
    if (i < text.length) {
      document.getElementById("typewriter").innerHTML += text.charAt(i);
      i++;
      setTimeout(typeWriter, speed);
    }
  }

  typeWriter();

});


















