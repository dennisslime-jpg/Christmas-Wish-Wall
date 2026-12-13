console.log("開始使用 Supabase...");

const wishForm = document.getElementById("wishForm");

if (wishForm) {

    wishForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const message = document.getElementById("message").value.trim();
        const cardColor = document.getElementById("cardColor").value;

        if (username === "" || message === "") {
            alert("請填寫名字和聖誕祝福！");
            return;
        }

        const { error } = await window.db
            .from("wishes")
            .insert([
                {
                    username: username,
                    message: message,
                    color: cardColor
                }
            ]);

        if (error) {
            console.error("發布失敗：", error.message);
            alert("發布失敗，請稍後再試！");
            return;
        }

        alert("聖誕祝福發布成功！");
        window.location.href = "wall.html";

    });

}

let visitorId = localStorage.getItem("christmasVisitorId");

if (!visitorId) {
    visitorId = crypto.randomUUID();
    localStorage.setItem("christmasVisitorId", visitorId);
}

const wishList = document.getElementById("wishList");

if (wishList) {

    async function loadWishes() {

        const { data: wishes, error: wishError } = await window.db
            .from("wishes")
            .select("*")
            .order("created_at", { ascending: false });

        if (wishError) {
            console.error("讀取祝福失敗：", wishError.message);
            return;
        }

        const { data: likes, error: likeError } = await window.db
            .from("likes")
            .select("wish_id, visitor_id");

        if (likeError) {
            console.error("讀取按讚失敗：", likeError.message);
            return;
        }

        wishList.innerHTML = "";

        if (wishes.length === 0) {
            wishList.textContent = "目前還沒有聖誕祝福！";
            return;
        }

        wishes.forEach(function(wish) {

            const card = document.createElement("div");
            card.classList.add("wish-card");
            card.style.backgroundColor = wish.color;

            const name = document.createElement("h3");
            name.textContent = "🎄 " + wish.username;

            const message = document.createElement("p");
            message.textContent = wish.message;

            const publishTime = document.createElement("small");

            const date = new Date(wish.created_at);

            const month = date.getMonth() + 1;
            const day = date.getDate();

            const hours = date.getHours();
            const minutes = String(date.getMinutes()).padStart(2, "0");

            const period = hours >= 12 ? "下午" : "上午";
            const displayHour = hours % 12 || 12;

            publishTime.textContent =
            `${wish.username}於 ${month}/${day}${period} ${displayHour}:${minutes} 發布`;

            publishTime.classList.add("publish-time");

            const wishLikes = likes.filter(function(like) {
                return like.wish_id === wish.id;
            });

            const likeCount = wishLikes.length;

            const alreadyLiked = wishLikes.some(function(like) {
                return like.visitor_id === visitorId;
            });

            const likeButton = document.createElement("button");
            likeButton.classList.add("wish-like-button");

            const heart = document.createElement("span");
            heart.textContent = alreadyLiked ? "❤️ " : "🤍 ";

            const count = document.createElement("span");
            count.classList.add("wish-like-count");
            count.textContent = likeCount;

            likeButton.appendChild(heart);
            likeButton.appendChild(count);

            likeButton.addEventListener("click", async function() {

                likeButton.disabled = true;

                let result;

                if (alreadyLiked) {

                    result = await window.db
                        .from("likes")
                        .delete()
                        .eq("wish_id", wish.id)
                        .eq("visitor_id", visitorId);

                } else {

                    result = await window.db
                        .from("likes")
                        .insert([
                            {
                                wish_id: wish.id,
                                visitor_id: visitorId
                            }
                        ]);

                }

                if (result.error) {
                    console.error("按讚操作失敗：", result.error.message);
                    alert("操作失敗，請稍後再試！");
                }

                await loadWishes();

            });

            card.appendChild(name);
            card.appendChild(message);
            card.appendChild(publishTime);
            card.appendChild(likeButton);

            wishList.appendChild(card);

        });

    }

    window.db
        .channel("christmas-wall-realtime")

        .on(
            "postgres_changes",
            {
                event: "*",
                schema: "public",
                table: "wishes"
            },
            function() {
                loadWishes();
            }
        )

        .on(
            "postgres_changes",
            {
                event: "*",
                schema: "public",
                table: "likes"
            },
            function() {
                loadWishes();
            }
        )

        .subscribe(function(status) {

            console.log("Realtime 狀態：", status);

            if (status === "SUBSCRIBED") {
                console.log("即時同步已啟動！");
                loadWishes();
            }

        });

}

const snowContainer = document.getElementById("snow-container");

console.log("雪花容器：", snowContainer);

if (snowContainer) {

    const snowCount = 50;

    for (let i = 0; i < snowCount; i++) {

        const snowflake = document.createElement("div");

        snowflake.classList.add("snowflake");
        snowflake.textContent = "❄";

        snowflake.style.left = Math.random() * 100 + "%";

        snowflake.style.fontSize =
            (Math.random() * 12 + 8) + "px";

        snowflake.style.opacity =
            Math.random() * 0.6 + 0.3;

        snowflake.style.animationDuration =
            (Math.random() * 8 + 5) + "s";

        snowflake.style.animationDelay =
            (Math.random() * -13) + "s";

        snowContainer.appendChild(snowflake);
    }
}