
let gamesequence = [];
let usersequence = [];
let level = 0;
let started = false;

let buttoncolors = ["red", "blue", "green", "yellow"];

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
    if (!started) {
        started = true;
        levelupdate();
    }
});

function flashbtn(btncolor) {
    let btn = document.querySelector(`.${btncolor}`);

    btn.classList.add("flash");

    setTimeout(function () {
        btn.classList.remove("flash");
    }, 100);
}

function userflashbtn(btncolor) {
    let btn = document.querySelector(`.${btncolor}`);

    btn.classList.add("userflash");

    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 100);
}

function levelupdate() {
    usersequence = [];

    level++;
    h2.innerText = `Level ${level}`;

    let randomnum = Math.floor(Math.random() * 4);
    let randomcolor = buttoncolors[randomnum];

    gamesequence.push(randomcolor);

    flashbtn(randomcolor);
}

function btnpressed(btncolor) {
    userflashbtn(btncolor);

    usersequence.push(btncolor);

    let currentindex = usersequence.length - 1;

    if (usersequence[currentindex] === gamesequence[currentindex]) {

        if (usersequence.length === gamesequence.length) {

            setTimeout(function () {
                levelupdate();
            }, 1000);
        }

    } else {

        h2.innerText = `Game Over! Your Score was ${level}. Press Any Key to Restart`;

        gamesequence = [];
        usersequence = [];
        level = 0;
        started = false;
    }
}

let allbtns = document.querySelectorAll(".btn");

for (let btn of allbtns) {

    btn.addEventListener("click", function () {

        let btncolor = this.getAttribute("id");

        btnpressed(btncolor);
    });
}

