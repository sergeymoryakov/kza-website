// UI kit page: loads the site's components and the service cards,
// without the menu, pop-up and animation code of the real page.
import "../components/ToggleAnimationWhite.js";
import "../components/ButtonToggleLess.js";
import "../components/ButtonToggleMore.js";
import "../components/LinkToggleTouchWhite.js";
import "../components/LinkToggleTouchBlack.js";
import "../components/LinkIconTouchWhite.js";
import "../components/LinkHomeWhite.js";
import "../components/Card.js";
import { cardsData } from "../components/cardsData.js";

const cardsGrid = document.getElementById("cardsGrid");

cardsData.forEach((card) => {
    const cardElement = document.createElement("card-container");
    cardElement.setAttribute("title", card.title);
    cardElement.setAttribute("icon", `/icons/${card.icon}`);
    cardElement.setAttribute("image", `/images/${card.image}`);
    cardElement.setAttribute("text", JSON.stringify(card.text));
    cardsGrid.appendChild(cardElement);
});
