
const groups = [
    { name: "group-a", count: 4 },
    { name: "group-b", count: 8 },
    { name: "group-c", count: 4 },
    { name: "group-d", count: 4 },
    { name: "group-e", count: 4 }
];

let seatNumber = 1;
let timer = null;

const fixedIndex = 5;
const fixedName = "課長";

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

// 効果音設定

const soundCheckbox = document.getElementById("sound");
const volumeSlider = document.getElementById("volume");
const volumeValue = document.getElementById("volume-value");

let audioContext = null;
let soundTimer = null;
let masterGain = null;
let noiseBuffer = null;

function prepareAudio() {
    if (!audioContext) {
        audioContext = new AudioContext();

        masterGain = audioContext.createGain();
        masterGain.connect(audioContext.destination);

        const length = Math.floor(audioContext.sampleRate * 0.12);

        noiseBuffer = audioContext.createBuffer(
            1,
            length,
            audioContext.sampleRate
        );

        const data = noiseBuffer.getChannelData(0);

        for (let i = 0; i < length; i++) {
            data[i] = Math.random() * 2 - 1;
        }
    }

    masterGain.gain.value = Number(volumeSlider.value) / 100;

    return audioContext.resume();
}

// ドラム音

function playDrum() {
    if (!audioContext || !soundCheckbox.checked) return;

    const noise = audioContext.createBufferSource();
    const filter = audioContext.createBiquadFilter();
    const gain = audioContext.createGain();

    const now = audioContext.currentTime;

    noise.buffer = noiseBuffer;

    filter.type = "bandpass";
    filter.frequency.value = 1800;
    filter.Q.value = 0.8;

    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    noise.start(now);
    noise.stop(now + 0.12);
}

// ドラムロール開始

async function startSound() {
    if (!soundCheckbox.checked || soundTimer !== null) return;

    try {
        await prepareAudio();

        if (timer === null || !soundCheckbox.checked) return;
        if (soundTimer !== null) return;

        playDrum();

        soundTimer = setInterval(playDrum, 65);
    } catch (error) {
        console.log("効果音を再生できませんでした");
    }
}

// ドラムロール停止

function stopSound() {
    clearInterval(soundTimer);
    soundTimer = null;

    if (masterGain) {
        masterGain.gain.value = 0;
    }
}

// 音量変更

volumeSlider.addEventListener("input", () => {
    volumeValue.textContent = volumeSlider.value + "%";

    if (masterGain && soundTimer !== null) {
        masterGain.gain.value = Number(volumeSlider.value) / 100;
    }
});

// 効果音ON・OFF

soundCheckbox.addEventListener("change", () => {
    if (!soundCheckbox.checked) {
        stopSound();
    } else if (timer !== null) {
        startSound();
    }
});

// スタート

document.getElementById("start").addEventListener("click", () => {
    if (timer !== null) return;

    displaySeats(shuffle(members));

    timer = setInterval(() => {
        displaySeats(shuffle(members));
    }, 100);

    startSound();
});

// ストップ

document.getElementById("stop").addEventListener("click", () => {
    if (timer === null) return;

    clearInterval(timer);
    timer = null;

    stopSound();
    displaySeats(finalSeats);
});

// リセット

document.getElementById("reset").addEventListener("click", () => {
    clearInterval(timer);
    timer = null;

    stopSound();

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
