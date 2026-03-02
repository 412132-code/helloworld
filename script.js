// script.js
const grimoire = {
    zh: { title: "你好，世界", sub: "在這永恆的迴廊中，吾等終將相遇。", voice: "zh-TW" },
    en: { title: "HELLO WORLD", sub: "The ancient gears begin to turn.", voice: "en-US" },
    jp: { title: "ハロー・ワールド", sub: "これが運命（シュタインズゲート）の選択か。", voice: "ja-JP" },
    de: { title: "HALLO WELT", sub: "Die Dunkelheit erwacht.", voice: "de-DE" }
};

const flashEl = document.getElementById('flash');
const langSelect = document.getElementById('lang-select');

function castSpell() {
    const lang = langSelect.value;
    const data = grimoire[lang];

    // 1. 視覺閃光衝擊
    flashEl.style.transition = 'none';
    flashEl.style.opacity = '0.8';
    setTimeout(() => {
        flashEl.style.transition = 'opacity 1s ease-out';
        flashEl.style.opacity = '0';
    }, 50);

    // 2. 文字轉換
    document.getElementById('greeting').innerText = data.title;
    document.getElementById('subtext').innerText = data.sub;

    // 3. 強大的語音功能 (語速調慢，增加威壓感)
    const msg = new SpeechSynthesisUtterance(data.title);
    msg.lang = data.voice;
    msg.pitch = 0.5; // 低沉頻率
    msg.rate = 0.8;  // 緩慢語氣
    window.speechSynthesis.speak(msg);
}

document.getElementById('summon-btn').addEventListener('click', castSpell);

// 初始設定
langSelect.addEventListener('change', castSpell);