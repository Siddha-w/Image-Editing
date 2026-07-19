const upload = document.getElementById("upload");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const brightnessSlider = document.getElementById("brightness");
const blurSlider = document.getElementById("blur");

const grayscaleBtn = document.getElementById("grayscale");
const rotateLeftBtn = document.getElementById("rotateLeft");
const rotateRightBtn = document.getElementById("rotateRight");
const resetBtn = document.getElementById("reset");
const downloadBtn = document.getElementById("download");

let img = new Image();

let brightness = 100;
let blur = 0;
let grayscale = false;
let rotation = 0;

// Upload Image
upload.addEventListener("change", function (e) {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (event) {

        img.onload = function () {

            canvas.width = img.width;
            canvas.height = img.height;

            drawImage();
        };

        img.src = event.target.result;
    };

    reader.readAsDataURL(file);

});

// Draw Image
function drawImage() {

    if (!img.src) return;

    const rad = rotation * Math.PI / 180;

    const sin = Math.abs(Math.sin(rad));
    const cos = Math.abs(Math.cos(rad));

    const newWidth = img.width * cos + img.height * sin;
    const newHeight = img.width * sin + img.height * cos;

    canvas.width = newWidth;
    canvas.height = newHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();

    ctx.translate(canvas.width / 2, canvas.height / 2);

    ctx.rotate(rad);

    let filter = `brightness(${brightness}%) blur(${blur}px)`;

    if (grayscale) {
        filter += " grayscale(100%)";
    }

    ctx.filter = filter;

    ctx.drawImage(
        img,
        -img.width / 2,
        -img.height / 2
    );

    ctx.restore();
}

// Brightness
brightnessSlider.addEventListener("input", function () {
    brightness = this.value;
    drawImage();
});

// Blur
blurSlider.addEventListener("input", function () {
    blur = this.value;
    drawImage();
});

// Grayscale
grayscaleBtn.addEventListener("click", function () {
    grayscale = !grayscale;
    drawImage();
});

// Rotate Left
rotateLeftBtn.addEventListener("click", function () {
    rotation -= 90;
    drawImage();
});

// Rotate Right
rotateRightBtn.addEventListener("click", function () {
    rotation += 90;
    drawImage();
});

// Reset
resetBtn.addEventListener("click", function () {

    brightness = 100;
    blur = 0;
    grayscale = false;
    rotation = 0;

    brightnessSlider.value = 100;
    blurSlider.value = 0;

    drawImage();

});

// Download
downloadBtn.addEventListener("click", function () {

    if (!img.src) {
        alert("Please upload an image first.");
        return;
    }

    const link = document.createElement("a");

    link.download = "edited-image.png";
    link.href = canvas.toDataURL("image/png");

    link.click();

});