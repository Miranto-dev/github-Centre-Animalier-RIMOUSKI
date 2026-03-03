const div_photo_montage = document.querySelector(".image_animalier");
const div_item_grand_tire = document.querySelector(".item_grand_titre");

const click_paragraphe_caramel = document.querySelector(".span_caramel");
const click_paragraphe_maya = document.querySelector(".span_maya");
const click_paragraphe_pompon = document.querySelector(".span_pompon");

const div_popup_caramel = document.querySelector(".div_popup_photo_caramel");
const div_popup_maya = document.querySelector(".div_popup_photo_maya");
const div_popup_pompon = document.querySelector(".div_popup_photo_pompon");

const bouton_exit_caramel = document.querySelector(".bouton_exit_caramel");
const bouton_exit_maya = document.querySelector(".bouton_exit_maya");
const bouton_exit_pompon = document.querySelector(".bouton_exit_pompon");

const main = document.querySelector("main");

window.addEventListener("load", () => {
  div_item_grand_tire.classList.add("show_item_grand_titre");
  div_photo_montage.classList.add("show_photo_montage");
  div_popup_caramel.style.display = "none";
  div_popup_maya.style.display = "none";
  div_popup_pompon.style.display = "none";
});

window.addEventListener("scroll", () => {
  if (window.scrollY <= 400) {
    console.log(scrollY);
    div_item_grand_tire.classList.add("show_item_grand_titre");
    div_photo_montage.classList.add("show_photo_montage");
  } else {
    div_item_grand_tire.classList.remove("show_item_grand_titre");
    div_photo_montage.classList.remove("show_photo_montage");
  }
});

click_paragraphe_caramel.addEventListener("click", () => {
  div_popup_caramel.style.display = "flex";
  div_popup_caramel.style.zIndex = "10";
  div_popup_caramel.style.transition = "0.5s easy";
  main.classList.add("body_blur");
});

click_paragraphe_maya.addEventListener("click", () => {
  div_popup_maya.style.display = "flex";
  div_popup_maya.style.zIndex = "10";
  div_popup_maya.style.transition = "0.5s easy";
  main.classList.add("body_blur");
});

click_paragraphe_pompon.addEventListener("click", () => {
  div_popup_pompon.style.display = "flex";
  div_popup_pompon.style.zIndex = "10";
  div_popup_pompon.style.transition = "0.5s easy";
  main.classList.add("body_blur");
});

bouton_exit_caramel.addEventListener("click", () => {
  div_popup_caramel.style.display = "none";
  main.classList.remove("body_blur");
});

bouton_exit_maya.addEventListener("click", () => {
  div_popup_maya.style.display = "none";
  main.classList.remove("body_blur");
});

bouton_exit_pompon.addEventListener("click", () => {
  div_popup_pompon.style.display = "none";
  main.classList.remove("body_blur");
});
