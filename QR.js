
let imgBox = document.getElementById("img-box");
let img = document.getElementById("img");
let text = document.getElementById("text");

function generateQr() {

    if (text.value.length > 0) {

        img.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + encodeURIComponent(text.value);

        imgBox.classList.add("show-img");

    } else {

        imgBox.classList.add("error");

        setTimeout(() => {
            imgBox.classList.remove("error");
        }, 1000);
    }
}
