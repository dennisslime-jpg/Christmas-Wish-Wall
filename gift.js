
const gifts = [
    {
        name: "精美巧克力禮盒",
        image: "images/chocolate.jpg",
        meaning: "願生活中的每一份甜蜜，都成為你珍藏的回憶。"
    },
    {
        name: "四葉草盆栽",
        image: "images/clover.jpg",
        meaning: "願幸運與希望常伴你左右，讓每一天都充滿新的可能。"
    },
    {
        name: "柔軟針織圍巾",
        image: "images/scarf.jpg",
        meaning: "願這個冬天有溫暖陪伴，讓你感受到關心與支持。"
    },
    {
        name: "星星造型吊飾",
        image: "images/star.jpg",
        meaning: "願你勇敢追逐夢想，在自己的天空裡閃閃發光。"
    },
    {
        name: "泰迪熊玩偶",
        image: "images/teddy.jpg",
        meaning: "願你始終保有純真的快樂，並在生活中感受到溫柔。"
    }
];

const giftBoxes = document.querySelectorAll(".gift-box");
const giftResult = document.getElementById("giftResult");

let opened = false;

giftBoxes.forEach(box => {
    box.addEventListener("click", function () {

        if (opened) return;

        opened = true;

        const index = Number(this.dataset.index);
        const gift = gifts[index];

        giftBoxes.forEach(item => {
            item.disabled = true;
        });

        this.classList.add("opened");

        giftResult.innerHTML = `
            <h2>恭喜你獲得 ${gift.name}！</h2>
            <img class="gift-reward-image" src="${gift.image}" alt="${gift.name}">
            <p>${gift.meaning}</p>
            <p>祝你聖誕快樂！</p>
        `;
    });
});
