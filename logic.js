let yesbtn = document.querySelector(".btn1");
let yesbtn2 = document.querySelector(".btn2");
let yesdiv = document.querySelector(".yes");
let buttons = document.querySelector(".buttons");
let text = document.querySelector(".text3");
yesbtn.addEventListener("click", () => {
  yesdiv.classList.remove("hide");
  buttons.classList.add("hide");
  text.classList.remove("hide");
});
yesbtn2.addEventListener("click", () => {
  yesdiv.classList.remove("hide");
  buttons.classList.add("hide");
});