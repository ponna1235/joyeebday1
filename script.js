const letters = document.querySelectorAll(".letter");
const lettersContainer = document.querySelector(".letters");

let zIndexCounter = 10;

/* place letters */
letters.forEach((letter) => {

  lettersContainer.appendChild(letter);

  const center =
    document.querySelector(".cssletter").offsetWidth / 2 -
    letter.offsetWidth / 2;

  letter.style.left = `${center}px`;

  /* drag functionality */
  let offsetX, offsetY;

  letter.addEventListener("mousedown", (e) => {

    if (e.target.tagName !== "BUTTON") {

      const rect = letter.getBoundingClientRect();

      letter.style.position = "fixed";
      letter.style.left = `${rect.left}px`;
      letter.style.top = `${rect.top}px`;

      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;

      letter.style.zIndex = zIndexCounter++;

      const moveAt = (x, y) => {
        letter.style.left = `${x - offsetX}px`;
        letter.style.top = `${y - offsetY}px`;
      };

      const onMouseMove = (event) => {
        moveAt(event.clientX, event.clientY);
      };

      const onMouseUp = () => {
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
      };

      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
    }
  });

});

/* OPEN ENVELOPE */
document
  .querySelector("#openEnvelope")
  .addEventListener("click", () => {

    document.querySelector(".envelope").classList.add("active");

    setTimeout(() => {
      document.querySelector(".letters").style.pointerEvents = "auto";
    }, 600);

  });

/* CLOSE LETTERS */
const closeButtons = document.querySelectorAll(".closeLetter");

closeButtons.forEach((button) => {

  button.addEventListener("click", (e) => {

    e.preventDefault();

    const letter = e.target.closest(".letter");

    if (letter) {
      letter.style.display = "none";
    }

  });

});


// ================= CONSENT FLOW =================

const consentBtn = document.getElementById("consentBtn");
const consentPage = document.getElementById("consentPage");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const noTexts = [
  "N)",
  "Are you sure??",
  "Fully Fully Sure?",
  "Please Daa",
  "Enthe Chakkare Alle Daa",
  "Onn Samadikk Daaaa",
  "Njn kadala mittai medchh theraada",
  "Please Ponnaaa",
  "Please Please Please",
  "Poyi Yes Click Cheyyada Patti!"
];

let noCount = 0;
let yesScale = 1;


/* OPEN CONSENT PAGE */
consentBtn.addEventListener("click", () => {

  document.querySelector(".cssletter").classList.add("fadeLetters");

  setTimeout(() => {

    consentPage.style.display = "flex";

    setTimeout(() => {
      consentPage.classList.add("show");
    }, 50);

  }, 1400);

});


/* NO BUTTON */
noBtn.addEventListener("click", () => {

  if (noCount >= 9) return;

  noCount++;

  noBtn.innerText = noTexts[noCount];

  yesScale += 0.35;

  yesBtn.style.transform = `scale(${yesScale})`;

});


/* YES BUTTON */
yesBtn.addEventListener("click", () => {

  const consentContainer =
    document.getElementById("consentPage");

  consentContainer.style.transition =
    "all 1s ease";

  consentContainer.style.opacity = "0";

  consentContainer.style.transform =
    "translateY(-20px)";

  setTimeout(() => {

    consentContainer.style.display = "none";

    const giftSection =
      document.getElementById("giftSection");

    giftSection.style.display = "block";

    setTimeout(() => {

      giftSection.classList.add("show");

      // START GIFT ANIMATION
      document
        .getElementById("merrywrap")
        .classList.add("step-1");

    }, 100);

  }, 1000);

});

/* ================= GIFT OPEN ================= */

const merrywrap = document.getElementById("merrywrap");
const giftbox = document.querySelector(".giftbox");

giftbox.addEventListener("click", () => {

  // OPEN BOX
  merrywrap.classList.remove("step-1");

  merrywrap.classList.add("step-2");

  // AFTER OPENING
  setTimeout(() => {

    // REMOVE ONLY GIFT BOX
    giftbox.style.display = "none";

    // SHOW TITLE + PARAGRAPHS AFTER BOX OPENS
    merrywrap.classList.add("step-3");

  }, 1500);

});

