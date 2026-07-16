// =========================================
// TWIBBON AHE
// PART 3A
// =========================================

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const frame = new Image();
frame.src = "frame.png";

let photo = new Image();

let photoLoaded = false;

// ----------------------------------
// Posisi Lingkaran Foto
// ----------------------------------

const circle = {

    x:713,
    y:713,
    radius:400

};

// ----------------------------------
// Transform Foto
// ----------------------------------

let imgX = circle.x;
let imgY = circle.y;

let imgScale = 1;

let imgRotation = 0;

// ----------------------------------
// Drag
// ----------------------------------

let dragging = false;

let startX = 0;
let startY = 0;

// ----------------------------------

const upload = document.getElementById("upload");
const zoom = document.getElementById("zoom");
const nama = document.getElementById("nama");

// ----------------------------------
// Upload
// ----------------------------------

upload.addEventListener("change",function(e){

    if(!e.target.files.length) return;

    const reader = new FileReader();

    reader.onload = function(ev){

        photo.onload = function(){

            photoLoaded = true;

            autoFit();

            draw();

        }

        photo.src = ev.target.result;

    }

    reader.readAsDataURL(e.target.files[0]);

});

// ----------------------------------
// Zoom Slider
// ----------------------------------

zoom.addEventListener("input",function(){

    imgScale = parseFloat(this.value);

    draw();

});

// ----------------------------------
// Nama
// ----------------------------------

nama.addEventListener("input",draw);

// ----------------------------------
// Tombol Zoom
// ----------------------------------

document.getElementById("zoomIn").onclick=function(){

    imgScale+=0.05;

    zoom.value=imgScale;

    draw();

}

document.getElementById("zoomOut").onclick=function(){

    imgScale-=0.05;

    if(imgScale<0.2) imgScale=0.2;

    zoom.value=imgScale;

    draw();

}

// ----------------------------------
// Rotasi
// ----------------------------------

document.getElementById("rotateLeft").onclick=function(){

    imgRotation-=5;

    draw();

}

document.getElementById("rotateRight").onclick=function(){

    imgRotation+=5;

    draw();

}

// ----------------------------------
// Reset
// ----------------------------------

document.getElementById("reset").onclick=function(){

    autoFit();

    draw();

}

// ----------------------------------
// Auto Fit
// ----------------------------------

function autoFit(){

    imgX=circle.x;

    imgY=circle.y;

    imgRotation=0;

    let s1=(circle.radius*2)/photo.width;

    let s2=(circle.radius*2)/photo.height;

    imgScale=Math.max(s1,s2);

    zoom.value=imgScale;

}

// ----------------------------
// Drag Mouse
// ----------------------------

canvas.addEventListener("mousedown", function(e){

    dragging = true;

    startX = e.offsetX;
    startY = e.offsetY;

});

canvas.addEventListener("mousemove", function(e){

    if(!dragging) return;

    let dx = e.offsetX - startX;
    let dy = e.offsetY - startY;

    imgX += dx;
    imgY += dy;

    startX = e.offsetX;
    startY = e.offsetY;

    draw();

});

canvas.addEventListener("mouseup", function(){

    dragging = false;

});

canvas.addEventListener("mouseleave", function(){

    dragging = false;

});

// ----------------------------
// Zoom Scroll Mouse
// ----------------------------

canvas.addEventListener("wheel", function(e){

    e.preventDefault();

    if(e.deltaY < 0){

        imgScale += 0.05;

    }else{

        imgScale -= 0.05;

    }

    if(imgScale < 0.2)
        imgScale = 0.2;

    zoom.value = imgScale;

    draw();

});

// ----------------------------
// Draw
// ----------------------------

function draw(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    // ------------------------
    // FOTO
    // ------------------------

    if(photoLoaded){

        ctx.save();

        // Clip lingkaran
        ctx.beginPath();

        ctx.arc(
            circle.x,
            circle.y,
            circle.radius,
            0,
            Math.PI*2
        );

        ctx.closePath();

        ctx.clip();

        ctx.translate(imgX,imgY);

        ctx.rotate(imgRotation*Math.PI/180);

        ctx.scale(imgScale,imgScale);

        ctx.drawImage(

            photo,

            -photo.width/2,

            -photo.height/2

        );

        ctx.restore();

    }

    // ------------------------
    // FRAME
    // ------------------------

    ctx.drawImage(
        frame,
        0,
        0,
        canvas.width,
        canvas.height
    );

    // ------------------------
    // NAMA
    // ------------------------

let text = nama.value.toUpperCase();

ctx.save();

ctx.font = "bold 58px 'Baloo 2'";
ctx.textAlign = "center";
ctx.textBaseline = "middle";
    // <<< UBAH POSISI NAMA DI SINI >>>
const namaX = 713;
const namaY = 980;

// Hitung lebar teks
const textWidth = ctx.measureText(text).width;

// Ukuran background
const paddingX = 30;
const paddingY = 18;

const boxWidth = textWidth + paddingX * 2;
const boxHeight = 70;

const x = namaX - boxWidth / 2;
const y = namaY - boxHeight / 2;

// ===== Rounded Rectangle =====
ctx.fillStyle = "#1976D2"; // Biru

roundRect(ctx, x, y, boxWidth, boxHeight, 30);
ctx.fill();

// ===== Teks =====
ctx.lineWidth = 5;
ctx.strokeStyle = "#1E3A8A";
ctx.fillStyle = "#FFFFFF";

const textOffsetY = 5; // coba 4 atau 5

ctx.strokeText(text, namaX, namaY + textOffsetY);
ctx.fillText(text, namaX, namaY + textOffsetY);

ctx.restore();
}

function roundRect(ctx, x, y, width, height, radius){

    ctx.beginPath();

    ctx.moveTo(x + radius, y);

    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);

    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);

    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);

    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);

    ctx.closePath();

}

// ----------------------------
// Download PNG
// ----------------------------

document.getElementById("download").addEventListener("click", function () {

    draw();

    const dataURL = canvas.toDataURL("image/png");

    const a = document.createElement("a");

    a.href = dataURL;

    // Ambil nama dari input
	let namaFile = nama.value.trim().toUpperCase();

    // Jika kosong gunakan nama default
    if (namaFile === "") {
        namaFile = "Twibbon_AHE";
    }

    // Hapus karakter yang tidak boleh ada di nama file
    namaFile = namaFile.replace(/[\\/:*?"<>|]/g, "");

	a.download = "AHE - " + namaFile + ".png";

    document.body.appendChild(a);

    a.click();

    document.body.removeChild(a);

});

// ----------------------------
// Touch Support (HP)
// ----------------------------

canvas.addEventListener("touchstart",function(e){

    if(!photoLoaded) return;

    e.preventDefault();

    dragging = true;

    const rect = canvas.getBoundingClientRect();

    startX = e.touches[0].clientX - rect.left;
    startY = e.touches[0].clientY - rect.top;

});

canvas.addEventListener("touchmove",function(e){

    if(!dragging) return;

    e.preventDefault();

    const rect = canvas.getBoundingClientRect();

    const x = e.touches[0].clientX - rect.left;
    const y = e.touches[0].clientY - rect.top;

    imgX += x-startX;
    imgY += y-startY;

    startX = x;
    startY = y;

    draw();

});

canvas.addEventListener("touchend",function(){

    dragging=false;

});

// ----------------------------
// Frame Loaded
// ----------------------------

frame.onload=function(){

    draw();

};

// ----------------------------
// Keyboard
// ----------------------------

document.addEventListener("keydown",function(e){

    switch(e.key){

        case "ArrowUp":
            imgY-=5;
            break;

        case "ArrowDown":
            imgY+=5;
            break;

        case "ArrowLeft":
            imgX-=5;
            break;

        case "ArrowRight":
            imgX+=5;
            break;

        default:
            return;

    }

    draw();

});

// ----------------------------
// Render Pertama
// ----------------------------

draw();
