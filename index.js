const bouton_envoyer = document.querySelector(".bouton_envoyer");
const message_de_confirmation = document.querySelector(
  ".message_de_confirmation",
);

bouton_envoyer.addEventListener("click", () => {
  message_de_confirmation.classList.toggle("message_de_confirmation_afficher");
});
