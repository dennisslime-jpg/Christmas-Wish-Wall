
const foods = [
    "仙桃總鋪",
    "木筷子",
    "A華滷味",
    "丼滋丼",
    "好食廚房",
    "八國chill一夏",
    "Oh 莫！韓式料理",
    "炸雞大獅",
    "安南屋",
    "喝水就好"
];

const canvas = document.getElementById("foodWheel");
const ctx = canvas.getContext("2d");
const spinButton = document.getElementById("spinButton");
const result = document.getElementById("result");

const colors = [
    "#C94C4C",
    "#E6B85C",
    "#39765A",
    "#547DA8",
    "#A66C91",
    "#D97845",
    "#5D8D83",
    "#BA8A45",
    "#76649B",
    "#729A62"
];

const slice = (Math.PI * 2) / foods.length;

let rotation = 0;
let spinning = false;

function drawWheel() {
    const center = 250;
    const radius = 240;

    ctx.clearRect(0, 0, 500, 500);
    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(rotation);

    for (let i = 0; i < foods.length; i++) {
        const startAngle = -Math.PI / 2 + i * slice;
        const endAngle = startAngle + slice;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = colors[i];
        ctx.fill();
        ctx.strokeStyle = "#FFF4D8";
        ctx.lineWidth = 3;
        ctx.stroke();

        const middleAngle = startAngle + slice / 2;
        const textX = Math.cos(middleAngle) * 155;
        const textY = Math.sin(middleAngle) * 155;

        ctx.save();
        ctx.translate(textX, textY);
        ctx.rotate(middleAngle + Math.PI / 2);
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold 15px Microsoft JhengHei, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(foods[i], 0, 0, 130);
        ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(0, 0, 35, 0, Math.PI * 2);
    ctx.fillStyle = "#F7E4B2";
    ctx.fill();
    ctx.strokeStyle = "#A87A32";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.restore();
}

function spinWheel() {
    if (spinning) return;

    spinning = true;
    spinButton.disabled = true;

    result.textContent = "你的聖誕大餐是……";

    const selectedIndex = Math.floor(Math.random() * foods.length);
    const extraRounds = 5 + Math.floor(Math.random() * 4);

    const normalize = angle =>
        ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);

    const targetAngle = normalize(-(selectedIndex + 0.5) * slice);
    const currentAngle = normalize(rotation);

    const totalRotation =
        normalize(targetAngle - currentAngle) +
        extraRounds * Math.PI * 2;

    const startRotation = rotation;
    const duration = 5000;
    const startTime = performance.now();

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 4);

        rotation = startRotation + totalRotation * easeOut;
        drawWheel();

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            rotation = startRotation + totalRotation;
            drawWheel();

            result.innerHTML =
                "🎉 恭喜你抽中了<br><span>" +
                foods[selectedIndex] +
                "</span><br>笑死";

            spinning = false;
            spinButton.disabled = false;
        }
    }

    requestAnimationFrame(animate);
}

spinButton.addEventListener("click", spinWheel);

document.getElementById("backButton").addEventListener("click", function () {
    window.location.href = "index.html";
});

drawWheel();
