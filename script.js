/* =========================================
   СТЕЖКА ДО ВЛАСНОЇ КВІТКИ ПАПОРОТІ
   СЦЕНА 1
   ========================================= */


/* =========================================
   ЕЛЕМЕНТИ
   ========================================= */

const startButton =
    document.getElementById("startButton");

const groups = [
    document.getElementById("group1"),
    document.getElementById("group2"),
    document.getElementById("group3")
];


const leafSound1 =
    document.getElementById("leafSound1");

const leafSound2 =
    document.getElementById("leafSound2");

const gongSound =
    document.getElementById("gongSound");


/* =========================================
   ЗВУК
   ========================================= */

function playSound(sound) {

    sound.currentTime = 0;

    sound.play().catch((error) => {

        console.log(
            "Не вдалося відтворити звук:",
            error
        );

    });
}


/* =========================================
   ПОКАЗ РЯДКА
   ========================================= */

function showLine(line) {

    line.classList.add("visible");

    playSound(leafSound1);
}


/* =========================================
   СХОВАТИ РЯДКИ ГРУПИ
   ========================================= */

function hideLines(group) {

    const lines =
        group.querySelectorAll(".line");

    lines.forEach((line) => {

        line.classList.remove("visible");

    });

}


/* =========================================
   ПОКАЗАТИ ПЕРШІ ДВА РЯДКИ
   ========================================= */

function showFirstTwo(group) {

    const lines =
        group.querySelectorAll(".line");

    showLine(lines[0]);

    setTimeout(() => {

        showLine(lines[1]);

    }, 1700);

}


/* =========================================
   ПОКАЗ ТРЕТЬОГО РЯДКА
   ========================================= */

function showThirdLine(group) {

    const lines =
        group.querySelectorAll(".line");

    setTimeout(() => {

        showLine(lines[2]);

    }, 3400);

}


/* =========================================
   ПЕРША ГРУПА
   ========================================= */

function playGroup1() {

    const group = groups[0];

    group.classList.add("active");

    showFirstTwo(group);

    showThirdLine(group);


    /*
       Після того як усі три рядки
       побули разом на екрані,
       група зникає.
    */

    setTimeout(() => {

        group.classList.add("fade-out");

    }, 6500);

}


/* =========================================
   ДРУГА ГРУПА
   ========================================= */

function playGroup2() {

    const group = groups[1];

    group.classList.add("active");

    showFirstTwo(group);

    showThirdLine(group);


    setTimeout(() => {

        group.classList.add("fade-out");

    }, 6500);

}


/* =========================================
   ТРЕТЯ ГРУПА
   ========================================= */

function playGroup3() {

    const group = groups[2];

    const lines =
        group.querySelectorAll(".line");


    group.classList.add("active");


    /*
       Перший рядок
    */

    showLine(lines[0]);


    /*
       Другий рядок
    */

    setTimeout(() => {

        showLine(lines[1]);

    }, 1700);


    /*
       Спеціальний шелест
       перед «квіткою папороті»
    */

    setTimeout(() => {

        playSound(leafSound2);

    }, 3400);


    /*
       Поява «квіткою папороті»
    */

    setTimeout(() => {

        lines[2].classList.add("visible");

    }, 3900);


    /*
       Сяйво
    */

    setTimeout(() => {

        lines[2].classList.add("glowing");

    }, 5000);


    /*
       Перший гонг
    */

    setTimeout(() => {

        playSound(gongSound);

    }, 9000);

}


/* =========================================
   ЗАПУСК МАНДРІВКИ
   ========================================= */

function startJourney() {


    /*
       Кнопка зникає
    */

    startButton.classList.add("hide");


    /*
       Група 1
    */

    setTimeout(() => {

        playGroup1();

    }, 1200);


    /*
       Група 2
    */

    setTimeout(() => {

        /*
           Перед новою групою
           прибираємо попередню.
        */

        groups[0].classList.remove("active");

        hideLines(groups[0]);


        playGroup2();

    }, 9700);


    /*
       Група 3
    */

    setTimeout(() => {

        groups[1].classList.remove("active");

        hideLines(groups[1]);


        playGroup3();

    }, 19400);

    // Після вступу та останнього гонга показуємо запитання
    setTimeout(() => {
        document.getElementById("introScene").hidden = true;
        document.getElementById("choiceScene").hidden = false;
    }, 30500);

}


/* =========================================
   КНОПКА
   ========================================= */

startButton.addEventListener(
    "click",
    startJourney
);

/* =================================
   ВИБІР ВІДПОВІДІ
================================= */

const choiceButtons = document.querySelectorAll(".choice-button");
const enterForestButton = document.getElementById("enterForestButton");

let selectedAnswer = null;

choiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
        selectedAnswer = button.dataset.answer;

        choiceButtons.forEach((item) => {
            item.classList.remove("selected");
        });

        button.classList.add("selected");
        enterForestButton.hidden = false;
    });
});


/* =================================
   ВХІД ДО ЛІСУ
================================= */

enterForestButton.addEventListener("click", () => {
    document.getElementById("choiceScene").hidden = true;

    const forestScene = document.getElementById("forestScene");
    const forestImages = document.getElementById("forestImages");
    const lightDrop = document.getElementById("lightDrop");
    const chooseFlowerButton =
        document.getElementById("chooseFlowerButton");

    forestScene.hidden = false;

    // Початковий стан сцени
    forestImages.innerHTML = "";

    lightDrop.classList.remove(
        "approaching",
        "becoming-button"
    );
    lightDrop.hidden = false;

    chooseFlowerButton.hidden = true;
    chooseFlowerButton.classList.remove("appearing");

    // Поступова поява 12 образів у просторі лісу
    for (let i = 0; i < 12; i++) {
        const vision = document.createElement("div");
        const image = document.createElement("img");

        vision.className = "forest-vision";

        image.src = `Темнийліс${i + 1}.png`;
        image.alt = "";

        vision.appendChild(image);

        // Образи виникають один за одним
        vision.style.animationDelay = `${i * 3.5}s`;

        forestImages.appendChild(vision);
    }

    // Ледь помітна зоря починає оживати
    setTimeout(() => {
        lightDrop.classList.add("approaching");
    }, 49000);

    // Світло проривається крізь темряву
    setTimeout(() => {
        lightDrop.classList.remove("approaching");
        lightDrop.classList.add("becoming-button");
    }, 57000);

    // Сяйво перетворюється на кнопку
    setTimeout(() => {
        lightDrop.hidden = true;

        chooseFlowerButton.hidden = false;
        chooseFlowerButton.classList.add("appearing");
    }, 58800);
});
/* =================================
   ВИБІР КВІТКИ ПАПОРОТІ
================================= */

// Набори квіток відповідно до відповідей

/* =================================
   ВИБІР І ПОЯВА КВІТКИ
================================= */

const flowersByAnswer = {
    "1": [1, 2, 3, 5, 6, 8, 9, 10],
    "2": [1, 4, 7, 9, 10, 12],
    "3": [3, 6, 7, 10, 11],
    "4": [1, 3, 4, 5, 6, 8, 9, 10],
    "5": [2, 4, 7, 10, 11, 12]
};

const chooseFlowerButton = document.getElementById("chooseFlowerButton");
const flowerScene = document.getElementById("flowerScene");
const flowerImage = document.getElementById("flowerImage");
const flowerEffects = document.getElementById("flowerEffects");

let flowerChosen = false;

chooseFlowerButton.addEventListener("click", () => {

    if (flowerChosen || !selectedAnswer) return;

    flowerChosen = true;

    const flowerNumber = 2;
    const flowerFile = String(flowerNumber).padStart(2, "0") + ".jpg";

    /* Переходимо до фінальної сцени */
    document.getElementById("forestScene").hidden = true;

    flowerScene.hidden = false;

    /* Запускаємо гонг */
    playSound(gongSound);

    /* Очищуємо попередні ефекти */
    flowerImage.className = "";
    flowerEffects.className = "flower-effects";
    flowerEffects.innerHTML = "";

if (flowerNumber === 2) {
    flowerEffects.innerHTML = `
       
            <div class="intuition-mist intuition-mist-back"></div>
        <div class="intuition-mist intuition-mist-front"></div>

        <svg class="intuition-svg"
             viewBox="0 0 497 279"
             preserveAspectRatio="none"
             xmlns="http://www.w3.org/2000/svg">

            <defs>

                <!-- Обмеження ефектів ділянкою струмка -->
                <clipPath id="intuitionRiver">
                    <path d="
                        M 355 112
                        C 375 112, 390 126, 410 137
                        C 445 145, 480 146, 510 162
                        L 510 290
                        L -10 290
                        L -10 235
                        C 45 232, 90 220, 135 210
                        C 180 200, 205 185, 235 174
                        C 275 163, 320 165, 350 145
                        C 365 135, 365 122, 355 112
                        Z
                    "/>
                </clipPath>

                <!-- М'яке світло квітки -->
                <radialGradient id="intuitionGlow">
                    <stop offset="0%" stop-color="#fff6c9" stop-opacity="0.8"/>
                    <stop offset="30%" stop-color="#ffe9a0" stop-opacity="0.3"/>
                    <stop offset="65%" stop-color="#e8d99b" stop-opacity="0.08"/>
                    <stop offset="100%" stop-color="#fff0b0" stop-opacity="0"/>
                </radialGradient>

                <!-- Відблиски на воді -->
                <linearGradient id="riverLight">
                    <stop offset="0%" stop-color="#d5e9dc" stop-opacity="0"/>
                    <stop offset="45%" stop-color="#fff5c5" stop-opacity="0.8"/>
                    <stop offset="100%" stop-color="#c4e6e8" stop-opacity="0"/>
                </linearGradient>

            </defs>

            <!-- Світло, що народжується в квітці -->
            <ellipse class="intuition-flower-glow"
                     cx="205" cy="80"
                     rx="95" ry="85"
                     fill="url(#intuitionGlow)"/>

            <!-- Рух світлових відблисків усередині струмка -->
            <g clip-path="url(#intuitionRiver)">

                <path class="intuition-river-flow"
                      d="M390 124
                         C370 145, 335 153, 300 160
                         C260 166, 240 174, 225 188
                         C205 205, 180 216, 145 226
                         C105 239, 55 250, -10 255"
                      fill="none"
                      stroke="url(#riverLight)"
                      stroke-width="9"
                      stroke-linecap="round"
                      stroke-dasharray="2 19"/>

                <path class="intuition-river-flow intuition-river-flow-2"
                      d="M410 140
                         C380 153, 350 160, 320 166
                         C285 173, 260 184, 245 198
                         C220 218, 185 232, 145 243
                         C100 255, 50 263, -10 267"
                      fill="none"
                      stroke="#e7f3d4"
                      stroke-width="3"
                      stroke-linecap="round"
                      stroke-dasharray="1 24"/>

            </g>

        </svg>
    `;
    `;
}

    flowerImage.style.opacity = "0";

    /* Додаємо номер обраної квітки */
    flowerImage.dataset.flower = flowerNumber;

    flowerEffects.dataset.flower = flowerNumber;

    /* Завантажуємо зображення */
    flowerImage.onload = () => {

        flowerImage.className = "flower-appearing flower-breathing";

        flowerEffects.classList.add("flower-effect-" + flowerNumber);

        flowerImage.style.opacity = "";

    };

    flowerImage.onerror = () => {

        console.error("Не вдалося завантажити квітку:", flowerFile);

    };

    flowerImage.src = flowerFile;

});
