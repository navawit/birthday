const photoSources = [
    "hy.jpg",
    "n.jpg",
    "n0.jpg",
    "n1.jpg",
    "n2.jpg",
    "n3.jpg",
    "n4.jpg",
    "n5.jpg",
    "n6.jpg",
    "n7.jpg",
    "n8.jpg",
    "n9.jpg",
    "nh.jpg",
    "nj.jpg",
    "njk.jpg",
    "nn.jpg",
    "nn1.jpg",
    "nn2.jpg",
    "nn3.jpg",
    "nn4.jpg",
    "nn5.jpg",
    "nn6.jpg",
    "nn7.jpg",
    "nnfh.jpg",
    "nnh.jpg",
    "nnn.jpg",
    " n99.jpg ",
    "n100.jpg",
    "n122.jpg",
    "n133.jpg",
    "n144.jpg ",
    "n155.jpg",
    "n166.jpg",
    "n177.jpg ",
    "n188.jpg ",
    "n00.jpg",
    "n11.jpg",
    "n22.jpg",
    "n33.jpg",
    "n44.jpg",
    "n55.jpg",
    "n66.jpg",
    "n77.jpg",
    "n88.jpg"
];

const balloonColors = [
    ["#ff8eb3", "#d82d74"],
    ["#ffd39b", "#f08a24"],
    ["#cdb7ff", "#8b56f0"],
    ["#9ce8da", "#2eaa93"],
    ["#ffe889", "#f3b220"],
  ["#ff8eb3", "#530928"],
    ["#ffd39b", "#2f1a05"],
    ["#cdb7ff", "#27ce6d"],
    ["#9ce8da", "#367d70"],
    ["#ffe889", "#c55454"]
];

const pages = [...document.querySelectorAll(".page")];
const floatingContainer = document.getElementById("floatingContainer");
const photoGrid = document.getElementById("photoGrid");

function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
}

function setRandomMotion(element, index) {
    element.style.left = `${randomBetween(0, 92)}%`;
    element.style.animationDuration = `${randomBetween(12, 24)}s`;
    element.style.animationDelay = `${randomBetween(-20, 0)}s`;
    element.style.setProperty("--drift-x-1", `${randomBetween(-40, 40)}px`);
    element.style.setProperty("--drift-x-2", `${randomBetween(-65, 65)}px`);
    element.style.setProperty("--drift-x-3", `${randomBetween(-45, 45)}px`);
    element.style.setProperty("--drift-x-4", `${randomBetween(-70, 70)}px`);
    element.style.setProperty("--rotate-1", `${randomBetween(-8, 8)}deg`);
    element.style.setProperty("--rotate-2", `${randomBetween(-14, 14)}deg`);
    element.style.setProperty("--rotate-3", `${randomBetween(-10, 10)}deg`);
    element.style.setProperty("--rotate-4", `${randomBetween(-16, 16)}deg`);
    element.style.opacity = `${randomBetween(0.55, 0.95)}`;
    element.style.zIndex = String((index % 3) + 1);
}

function createBalloon(index) {
    const balloon = document.createElement("div");
    const [topColor, bottomColor] = balloonColors[index % balloonColors.length];

    balloon.className = "float-item balloon";
    balloon.style.setProperty("--size", `${randomBetween(48, 84)}px`);
    balloon.style.setProperty("--balloon-top", topColor);
    balloon.style.setProperty("--balloon-bottom", bottomColor);
    setRandomMotion(balloon, index);

    return balloon;
}

function createPhoto(src, index) {
    const photo = document.createElement("img");

    photo.className = "float-item photo";
    photo.src = src;
    photo.alt = "Birthday memory";
    photo.loading = "lazy";
    photo.style.setProperty("--size", `${randomBetween(72, 118)}px`);
    setRandomMotion(photo, index);

    return photo;
}

function buildFloatingScene() {
    for (let i = 0; i < 8; i += 1) {
        floatingContainer.appendChild(createBalloon(i));
    }

    photoSources.forEach((src, index) => {
        floatingContainer.appendChild(createPhoto(src, index + 10));
    });
}

function buildPhotoGrid() {
    photoSources.forEach((src) => {
        const image = document.createElement("img");
        image.src = src;
        image.alt = "Birthday gallery photo";
        image.loading = "lazy";
        photoGrid.appendChild(image);
    });
}

function showPage(pageId) {
    pages.forEach((page) => {
        page.classList.toggle("active", page.id === pageId);
    });
}

document.addEventListener("click", (event) => {
    const nextTarget = event.target.closest("[data-next]");
    const backTarget = event.target.closest("[data-back]");

    if (nextTarget) {
        showPage(nextTarget.dataset.next);
    }

    if (backTarget) {
        showPage(backTarget.dataset.back);
    }
});

buildFloatingScene();
buildPhotoGrid();
