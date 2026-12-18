"use strict";

const timer = document.getElementById("timer");
const btn_start = document.getElementById("btn_start");
const btn_stop = document.getElementById("btn_stop");
const btn_reset = document.getElementById("btn_reset");
const message = document.getElementById("message");

let startTime; // Startボタンクリック時の時刻
let timeoutid; // ID
let stopTime = 0;
let targetSec; // Stopまでの経過時間

let soundStart = new Audio("sound/start.mp3");
let soundStop = new Audio("sound/stop1.mp3");
let soundReset = new Audio("sound/reset.mp3");
let soundStop2 = new Audio("sound/stop2.mp3");

function askTargetSeconds() {
  let input;

  while (true) {
    input = window.prompt("何秒に設定しますか？");

    if (
      input !== null &&
      input.trim() !== "" &&
      !isNaN(input) &&
      Number(input) > 0
    ) {
      targetSec = parseInt(input, 10);
      break;
    }

    alert("正しい秒数（1以上の数字）を入力してください。");
  }

  if (message) {
    message.textContent = `ちょうど${targetSec}秒でストップしてね！`;
  }
}

askTargetSeconds();
// ボタンを"初期"状態とする
setButtonStateInitial();

////////////////////////
// Startボタンクリック
////////////////////////
btn_start.addEventListener(
  "click",
  function () {
    soundStart.currentTime = 0;
    soundStart.play();
    // ボタンをタイマー"動作中"状態とする
    setButtonStateRunning();
    startTime = Date.now();
    countUp();
  },
  false
);

////////////////////////
// Stopボタンクリック
////////////////////////でセットしたタイマーを解除する際に使用

btn_stop.addEventListener(
  "click",
  function () {
    clearTimeout(timeoutid);
    stopTime = Date.now() - startTime;
    setButtonStateStopped();

    const minTarget = targetSec * 1000;
    const maxTarget = (targetSec + 1) * 1000;

    if (stopTime >= minTarget && stopTime < maxTarget) {
      soundStop2.currentTime = 0;
      soundStop2.play();

      document.body.style.backgroundImage = "url('img/fireworks.gif')";
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundRepeat = "no-repeat";
      document.body.style.backgroundPosition = "center";
      document.body.style.backgroundColor = "rgba(0,0,0,0)";
    } else {
      soundStop.currentTime = 0;
      soundStop.play();
    }
  },
  false
);
////////////////////////
// Resetボタンクリック
////////////////////////
btn_reset.addEventListener("click", function () {
  soundReset.currentTime = 0;
  soundReset.play();

  document.body.style.backgroundImage = "";
  document.body.style.backgroundColor = "rgba(233, 168, 227, 0.6)";
  // ボタンを"初期"状態とする
  timer.classList.remove("timer_appear");
  setButtonStateInitial();
  timer.textContent = "00:00.000";
  stopTime = 0;

  setTimeout(() => {
    askTargetSeconds();
  }, 100);
});

function countUp() {
  const d = new Date(Date.now() - startTime + stopTime);
  /* padStart()で２桁固定表示とする */
  const m = String(d.getMinutes()).padStart(2, "0");
  const s = String(d.getSeconds()).padStart(2, "0");
  const ms = String(d.getMilliseconds()).padStart(3, "0");
  /* 描画 */
  timer.textContent = `${m}:${s}.${ms}`;

  timeoutid = setTimeout(() => {
    //再帰呼び出し
    countUp();
  }, 10);
}

// 初期 または Reset後
function setButtonStateInitial() {
  btn_start.classList.remove("js-inactive");
  btn_stop.classList.add("js-inactive");
  btn_reset.classList.add("js-inactive");
  btn_start.classList.remove("js-unclickable");
  btn_stop.classList.add("js-unclickable");
  btn_reset.classList.add("js-unclickable");
}

// 状態:タイマー動作中
function setButtonStateRunning() {
  timer.classList.add("timer-fontColor_hidden"); //時間を見えなくする
  btn_start.classList.add("js-inactive"); // 非活性
  btn_stop.classList.remove("js-inactive"); // 活性
  btn_reset.classList.add("js-inactive"); // 非活性
  btn_start.classList.add("js-unclickable");
  btn_stop.classList.remove("js-unclickable");
  btn_reset.classList.add("js-unclickable");
}

// 状態:タイマー停止中
function setButtonStateStopped() {
  timer.classList.remove("timer-fontColor_hidden"); //時間を見えるようにする
  timer.classList.add(".timer_appear"); //時間をゆっくり表示
  btn_start.classList.add("js-inactive"); // 活性
  btn_stop.classList.add("js-inactive"); // 非活性
  btn_reset.classList.remove("js-inactive"); // 活性
  btn_start.classList.add("js-unclickable");
  btn_stop.classList.add("js-unclickable");
  btn_reset.classList.remove("js-unclickable");
}
