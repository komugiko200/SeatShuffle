
const groups = [
    { name: "group-a", count: 4 },
    { name: "group-b", count: 8 },
    { name: "group-c", count: 4 },
    { name: "group-d", count: 4 },
    { name: "group-e", count: 4 }
];

let seatNumber = 1;
let timer = null;

// 固定席
const fixedIndex = 5;
const fixedName = "課長";

// 最終座席
const finalSeats = [
    "★", "中島", "若林", "川副",
    "松下", "課長", "★", "平野",
    "★", "酒井", "松浦", "服部",
    "沖本", "伊岐見", "林", "日下",
    "長谷川", "小川", "高柳", "江崎",
    "清水", "坂下", "伊藤", "松本"
];

const members = finalSeats.filter((name, index) => {
    return index !== fixedIndex;
});

// 座席作成
groups.forEach(group => {
    const container = document.querySelector("." + group.name);

    for (let i = 0; i < group.count; i++) {
        const seat = document.createElement("div");

        seat.className = "seat";
        seat.id = "seat-" + seatNumber;

        if (seatNumber === fixedIndex + 1) {
            seat.textContent = fixedName;
            seat.classList.add("fixed");
        } else {
            seat.textContent = "?";
        }

        container.appendChild(seat);
        seatNumber++;
    }
});

// 座席表示
function displaySeats(list) {
    list.forEach((name, index) => {
        const seat = document.getElementById("seat-" + (index + 1));

        seat.textContent = name;
        seat.classList.toggle("empty", name === "★");
    });
}

// シャッフル
function shuffle(list) {
    const array = [...list];

    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }

    array.splice(fixedIndex, 0, fixedName);

    return array;
}

// スタート
document.getElementById("start").addEventListener("click", () => {
    if (timer !== null) return;

    displaySeats(shuffle(members));

    timer = setInterval(() => {
        displaySeats(shuffle(members));
    }, 100);
});

// ストップ
document.getElementById("stop").addEventListener("click", () => {
    if (timer === null) return;

    clearInterval(timer);
    timer = null;

    displaySeats(finalSeats);
});

// リセット
document.getElementById("reset").addEventListener("click", () => {
    clearInterval(timer);
    timer = null;

    const initialSeats = Array(24).fill("?");
    initialSeats[fixedIndex] = fixedName;

    displaySeats(initialSeats);
});
// 全画面表示
const fullscreenButton = document.getElementById("fullscreen");

fullscreenButton.addEventListener("click", async () => {
    try {
        if (!document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
        } else {
            await document.exitFullscreen();
        }
    } catch (error) {
        alert("全画面表示に切り替えられませんでした");
    }
});

document.addEventListener("fullscreenchange", () => {
    fullscreenButton.textContent = document.fullscreenElement
        ? "全画面解除"
        : "全画面表示";
});