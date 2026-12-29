import "./styles/index.css";
import "./components/ToggleAnimationWhite.js";
import "./components/ButtonToggleLess.js";
import "./components/ButtonToggleMore.js";
import "./components/LinkToggleTouchWhite.js";
import "./components/LinkToggleTouchBlack.js";
import "./components/LinkIconTouchWhite.js";
import "./components/LinkHomeWhite.js";
import "./components/Card.js";

// import data for cards in services section
import { cardsData } from "./components/cardsData.js";
import { initAnimation, setAnimation } from "./animation.js";

// initialize variables
const BODY_FIXED_CLASSNAME = "body-fixed";
const MENU_ANIMATION_ON_CLASSNAME = "dynamic";
const MENU_LINKS_HIDE_CLASSNAME = "hide";
const MENU_GETINTOUCH_HIDE_CLASSNAME = "hide";
const MENU_DROPDOWN_BUTTON_ACTIVE_CLASSNAME = "active";
const MENU_DROPDOWN_ACTIVE_CLASSNAME = "active";
const MODAL_WINDOW_ACTIVE_CLASSNAME = "modal-window-active";

// initialize DOM nodes
const bodyNode = document.querySelector("body");
const headerNode = document.getElementById("menu");
const mainNode = document.getElementById("main");
const footerNode = document.getElementById("footer");
const cardsGrid = document.getElementById("cardsGrid");
const menuLinksNode = document.querySelector(".menu-top__links");
const menuToggleAnimationBtnNode = document.querySelector(
    ".toggle-animation-white"
);
const menuGetintouchNode = document.getElementById("menuBtnGetintouch");
const burgerButtonNode = document.querySelector(".menu-burger");
const dropdownNode = document.querySelector(".menu-dropdown-wrapper");
const dropdownTextNode = document.querySelector(".menu-dropdown__text");

// modal window nodes
const modalWindowNode = document.getElementById("modalWindow");
const modalOpenBtnNode = document.getElementById("modalOpenBtn");
const modalWindowContentNode = document.getElementById("modalWindowContent");
const modalCloseBtnNode = document.getElementById("modalCloseBtn");

// While the menu or the pop-up is open, the parts behind it can't be
// reached with the keyboard or a screen reader ("inert").
function setInert(nodes, isInert) {
    nodes.forEach((node) => {
        node.inert = isInert;
    });
}

// modal window
function isPopupOpen() {
    return modalWindowNode.classList.contains(MODAL_WINDOW_ACTIVE_CLASSNAME);
}

function togglePopup() {
    const isOpen = modalWindowNode.classList.toggle(
        MODAL_WINDOW_ACTIVE_CLASSNAME
    );
    bodyNode.classList.toggle(BODY_FIXED_CLASSNAME, isOpen);
    setInert([headerNode, mainNode, footerNode], isOpen);
    if (isOpen) {
        // wait until the pop-up is visible, otherwise it can't get focus
        setTimeout(() => modalCloseBtnNode.focus(), 50);
    } else {
        modalOpenBtnNode.focus({ preventScroll: true });
    }
}

// dropdown menu section
function isMenuOpen() {
    return dropdownNode.classList.contains(MENU_DROPDOWN_ACTIVE_CLASSNAME);
}

function toggleDropdownMenu() {
    const isOpen = dropdownNode.classList.toggle(
        MENU_DROPDOWN_ACTIVE_CLASSNAME
    );
    bodyNode.classList.toggle(BODY_FIXED_CLASSNAME, isOpen);
    menuLinksNode.classList.toggle(MENU_LINKS_HIDE_CLASSNAME, isOpen);
    menuGetintouchNode.classList.toggle(MENU_GETINTOUCH_HIDE_CLASSNAME, isOpen);
    burgerButtonNode.classList.toggle(
        MENU_DROPDOWN_BUTTON_ACTIVE_CLASSNAME,
        isOpen
    );
    burgerButtonNode.setAttribute("aria-expanded", isOpen);
    setInert([mainNode, footerNode], isOpen);
}

function closeWithEscape(event) {
    if (event.key !== "Escape") return;
    if (isPopupOpen()) {
        togglePopup();
    } else if (isMenuOpen()) {
        toggleDropdownMenu();
        burgerButtonNode.focus();
    }
}

// toggle animation
function toggleAnimation() {
    const isOn = menuToggleAnimationBtnNode.classList.toggle(
        MENU_ANIMATION_ON_CLASSNAME
    );
    menuToggleAnimationBtnNode.setAttribute("aria-pressed", isOn);
    setAnimation(isOn);
}

// render cards in services section
cardsData.forEach((card) => {
    const cardElement = document.createElement("card-container");
    cardElement.setAttribute("title", card.title);
    cardElement.setAttribute("icon", `icons/${card.icon}`);
    cardElement.setAttribute("image", `images/${card.image}`);
    cardElement.setAttribute("text", JSON.stringify(card.text));
    cardsGrid.appendChild(cardElement);
});

// Event Listener for Burger & Dropdown Menu
[burgerButtonNode, dropdownTextNode].forEach((node) => {
    node.addEventListener("click", toggleDropdownMenu);
});

// Event Listener for Toggle Animation
initAnimation(menuToggleAnimationBtnNode);
menuToggleAnimationBtnNode.addEventListener("click", toggleAnimation);

// Escape closes the pop-up or the menu
document.addEventListener("keydown", closeWithEscape);

// Event Listeners for Modal Window
modalOpenBtnNode.addEventListener("click", togglePopup);
modalCloseBtnNode.addEventListener("click", togglePopup);
modalWindowNode.addEventListener("click", (event) => {
    const isClickOutsideContent = !event
        .composedPath()
        .includes(modalWindowContentNode);

    if (isClickOutsideContent) {
        togglePopup();
    }
});
