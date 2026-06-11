const button = document.querySelector('#action-button');
const resetButton = document.querySelector('#reset-button');

const image1 = document.querySelector('#image-1');
const image2 = document.querySelector('#image-2');
const bgLeft = document.querySelector('#left-pipe');
const bgRight = document.querySelector('#right-pipe');

let numberOfClicks = 0;

function upImage(image) {
    image.classList.remove('image-down');
    image.classList.add('image-up');
}

function downImage(image) {
    image.classList.remove('image-up');
    image.classList.add('image-down');
}

function showImage(image) {
    image.classList.remove('image-transparent');
    image.classList.add('image-show');
}

function resetImages() {
    image1.classList.remove('image-up', 'image-down');
    image2.classList.remove('image-up', 'image-down');

    bgLeft.classList.remove('image-show');
    bgRight.classList.remove('image-show');

    bgLeft.classList.add('image-transparent');
    bgRight.classList.add('image-transparent');
}

function swapBackground(image, number) {
    if (pos === 'Left') {
        image.classList.remove('bg-left');
        image.classList.add('bg-right');
    }
}

function setPipeDirection(pipe, direction) {
    pipe.src = `images/${direction}.png`;
}

button.addEventListener('click', () => {
    numberOfClicks++;
    if (numberOfClicks % 2 === 0) {
        downImage(image1);
        upImage(image2);

        setPipeDirection(bgLeft, 'down');
        setPipeDirection(bgRight, 'up');
    } else {
        upImage(image1);
        downImage(image2);

        setPipeDirection(bgLeft, 'up');
        setPipeDirection(bgRight, 'down');
    }
    showImage(bgLeft);
    showImage(bgRight);
});

resetButton.addEventListener('click', () => {
    numberOfClicks = 0;
    resetImages();
});