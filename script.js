document.addEventListener("DOMContentLoaded", () => {
  const GAME_NODE = document.querySelector("#game-board");
  const WINNING_TEXT = document.querySelector("#victory-message");
  const START_GAME_BUTTON = document.querySelector("#new-game-button");

  const VISIBLE_CARD_CLASSNAME = "visible";
  const CARD_FLIP_TIMEOUT_MS = 500;
  const CARD_ELEMENTS = ["🍓", "🍉", "🍌", "🍏", "🥝", "🍇"];
  const CARDS_AMOUNT = 12;
  let VISIBLE_CARDS = [];

  START_GAME_BUTTON.addEventListener("click", startGame);

  function startGame() {
    // Очистити поле та повідомлення
    [GAME_NODE, WINNING_TEXT].forEach((el) => (el.innerHTML = ""));
    VISIBLE_CARDS = [];

    const CARD_VALUES = generateArrayWithPairs(CARD_ELEMENTS, CARDS_AMOUNT);

    CARD_VALUES.forEach(renderCard);

    const renderedCards = document.querySelectorAll(".card");

    // Показати всі картки на короткий час
    renderedCards.forEach((card) => card.classList.add(VISIBLE_CARD_CLASSNAME));

    setTimeout(() => {
      renderedCards.forEach((card) =>
        card.classList.remove(VISIBLE_CARD_CLASSNAME)
      );
    }, CARD_FLIP_TIMEOUT_MS * 2);
  }

  function generateArrayWithPairs(arr, fieldSize) {
    if (arr.length * 2 !== fieldSize) {
      console.error("Неможливо створити масив з парами з вказаного масиву та розміру.");
      return [];
    }

    const randomArray = [];
    const elementCounts = {};

    for (const item of arr) {
      elementCounts[item] = 0;
    }

    while (randomArray.length < fieldSize) {
      const randomIndex = Math.floor(Math.random() * arr.length);
      const randomElement = arr[randomIndex];

      if (elementCounts[randomElement] < 2) {
        randomArray.push(randomElement);
        elementCounts[randomElement]++;
      }
    }

    return shuffleArray(randomArray);
  }

  function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
  }

  function renderCard(cardText = "") {
    const card = document.createElement("div");
    card.classList.add("card");

    const cardInner = document.createElement("div");
    cardInner.classList.add("card-inner");

    const cardFront = document.createElement("div");
    cardFront.classList.add("card-front");
    cardFront.textContent = "?";

    const cardBack = document.createElement("div");
    cardBack.classList.add("card-back");
    cardBack.textContent = cardText;

    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);
    card.appendChild(cardInner);

    card.addEventListener("click", handleCardClick.bind(null, card));

    GAME_NODE.appendChild(card);
  }

  function handleCardClick(card) {
    if (card.classList.contains(VISIBLE_CARD_CLASSNAME)) return;

    const checkVictory = () => {
      const visibleCards = document.querySelectorAll(`.${VISIBLE_CARD_CLASSNAME}`);
      if (visibleCards.length === CARDS_AMOUNT) {
        WINNING_TEXT.textContent = "🎉 Вітаю, ви перемогли!";
      }
    };

    card.querySelector(".card-inner").addEventListener("transitionend", checkVictory);
    card.classList.add(VISIBLE_CARD_CLASSNAME);
    VISIBLE_CARDS.push(card);

    if (VISIBLE_CARDS.length % 2 !== 0) return;

    const [prevCard, currCard] = VISIBLE_CARDS.slice(-2);

    if (prevCard.textContent !== currCard.textContent) {
      VISIBLE_CARDS = VISIBLE_CARDS.slice(0, -2);
      setTimeout(() => {
        [prevCard, currCard].forEach((c) =>
          c.classList.remove(VISIBLE_CARD_CLASSNAME)
        );
      }, CARD_FLIP_TIMEOUT_MS);
    }
  }
});
