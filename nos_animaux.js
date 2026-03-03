const contenu_div_au_click = document.querySelector(".contenu_div_au_click");
const evnt_au_click = document.querySelector(".evnt_au_click");

evnt_au_click.addEventListener("click", () => {
  contenu_div_au_click.classList.toggle("show_div");
});
