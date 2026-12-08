const Button = document.getElementById("helloButton");
const Intro = document.getElementById("introduction");

Button.addEventListener("click", function() {
    Intro.textContent = "hello thanks for visiting  my page!";
});