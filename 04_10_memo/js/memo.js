"use strict";

// SweetAlert2 အားလုံးရဲ့ နောက်ခံပုံကို သတ်မှတ်ခြင်း
const MySwal = Swal.mixin({
  background: "#fff url('img/org.jpg') center/cover no-repeat",
});

document.addEventListener(
  "DOMContentLoaded",
  function () {
    // back ခလုတ်နှင့် အမှိုက်ပုံး icon နှိပ်သည့်အခါ ပုံမှန်အသံထွက်ရန်
    document.addEventListener("click", function (e) {
      if (e.target.classList.contains("trash") || e.target.id === "btn99") {
        playSound("click.mp3");
      }
    });

    if (typeof localStorage === "undefined") {
      window.alert("このブラウザはLocal Storage機能が実装されていません。");
      return;
    } else {
      viewStorage();
      saveLocalStorage();
      delLocalStorage();
      allClearLocalStorage();
    }
  },
  false
);

function saveLocalStorage() {
  const save = document.getElementById("save");
  save.addEventListener(
    "click",
    function (e) {
      e.preventDefault();

      const key = document.getElementById("textKey").value;
      const value = document.getElementById("textMemo").value;

      // ဘာမှမထည့်ဘဲ နှိပ်ပါက Error အသံထွက်ရန်
      if (key == "" || value == "") {
        playSound("error.mp3");
        MySwal.fire({
          title: "Memo app",
          html: "Key、Memoはいずれも必須です。",
          type: "error",
          allowOutsideClick: false,
        });
        return;
      } else {
        playSound("click.mp3");
        let w_msg =
          "LocalStorageに\n 「" +
          key +
          " " +
          value +
          "」 \nを保存（save）しますか？";
        MySwal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          if (result.value === true) {
            playSound("ok.mp3");
            localStorage.setItem(key, value);
            viewStorage();
            let w_msg =
              "LocalStorageに" +
              key +
              " " +
              value +
              "を保存（ほぞん）しました。";
            MySwal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
}

selectTable();
function selectTable() {
  const select = document.getElementById("select");
  select.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      selectCheckBox("select");
    },
    false
  );
}

function delLocalStorage() {
  const del = document.getElementById("del");

  del.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const chkbox1 = document.getElementsByName("chkbox1");
      const table1 = document.getElementById("table1");

      let w_cnt = 0;
      w_cnt = selectCheckBox("del");

      if (w_cnt >= 1) {
        let w_msg =
          "LocalStorageから選択されている" +
          w_cnt +
          "件を削除（delete）しますか？";
        MySwal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          if (result.value === true) {
            playSound("ok.mp3");
            for (let i = 0; i < chkbox1.length; i++) {
              if (chkbox1[i].checked) {
                localStorage.removeItem(
                  table1.rows[i + 1].cells[1].firstChild.data
                );
              }
            }
            viewStorage();

            let w_msg =
              "LocalStorageから" + w_cnt + "件を削除（delete）しました。";
            MySwal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            });

            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );

  // version-up5 add-str (အမှိုက်ပုံး icon နှိပ်၍ ဖျက်ခြင်း)
  const table1 = document.getElementById("table1");
  table1.addEventListener("click", (e) => {
    if (e.target.classList.contains("trash") === true) {
      let tr = e.target.parentNode.parentNode;
      let key = table1.rows[tr.sectionRowIndex + 1].cells[1].firstChild.data;
      let value = table1.rows[tr.sectionRowIndex + 1].cells[2].firstChild.data;

      let w_msg =
        "LocalStorageから\n 「" +
        key +
        " " +
        value +
        "」 \nを削除（delete）しますか？";
      MySwal.fire({
        title: "Memo app",
        html: w_msg,
        type: "question",
        showCancelButton: true,
      }).then(function (result) {
        if (result.value === true) {
          playSound("ok.mp3");
          localStorage.removeItem(key);
          viewStorage();
          let w_msg =
            "LocalStorageから" +
            key +
            " " +
            value +
            "を削除（delete）しました！";
          MySwal.fire({
            title: "Memo app",
            html: w_msg,
            type: "success",
            allowOutsideClick: false,
          });
          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    }
  });
  // version-up5 add-end
}

function allClearLocalStorage() {
  const allClear = document.getElementById("allClear");

  allClear.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      playSound("click.mp3");

      let w_msg =
        "LocalStorageのデータをすべて削除（all clear）します。\nよろしいですか？";
      MySwal.fire({
        title: "Memo app",
        html: w_msg,
        type: "question",
        showCancelButton: true,
      }).then(function (result) {
        if (result.value === true) {
          playSound("ok.mp3");
          localStorage.clear();
          viewStorage();

          let w_msg = "LocalStorageのデータをすべて削除（all clear）しました。";
          MySwal.fire({
            title: "Memo app",
            html: w_msg,
            type: "success",
            allowOutsideClick: false,
          });

          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    },
    false
  );
}

function selectCheckBox(mode) {
  let w_cnt = 0;
  const chkbox1 = document.getElementsByName("chkbox1");
  const table1 = document.getElementById("table1");
  let w_textKey = "";
  let w_textMemo = "";

  for (let i = 0; i < chkbox1.length; i++) {
    if (chkbox1[i].checked) {
      if (w_cnt === 0) {
        w_textKey = table1.rows[i + 1].cells[1].firstChild.data;
        w_textMemo = table1.rows[i + 1].cells[2].firstChild.data;
      }
      w_cnt++;
    }
  }
  document.getElementById("textKey").value = w_textKey;
  document.getElementById("textMemo").value = w_textMemo;

  if (mode === "select") {
    if (w_cnt === 1) {
      playSound("click.mp3");
      return w_cnt;
    } else {
      playSound("error.mp3");
      MySwal.fire({
        title: "Memo app",
        html: "1つ選択（select）してください。",
        type: "error",
        allowOutsideClick: false,
      });
    }
  }

  if (mode === "del") {
    if (w_cnt >= 1) {
      playSound("click.mp3");
      return w_cnt;
    } else {
      playSound("error.mp3");
      MySwal.fire({
        title: "Memo app",
        html: "1つ以上選択（select）してください。",
        type: "error",
        allowOutsideClick: false,
      });
    }
  }
}

function viewStorage() {
  const list = document.getElementById("list");

  while (list.rows[0]) list.deleteRow(0);

  for (let i = 0; i < localStorage.length; i++) {
    let w_key = localStorage.key(i);

    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    let td4 = document.createElement("td");

    list.appendChild(tr);
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);

    td1.innerHTML = '<input name="chkbox1" type="checkbox">';
    td2.innerHTML = w_key;
    td3.innerHTML = localStorage.getItem(w_key);
    td4.innerHTML = "<img src='img/delete.png' class='trash'>";
  }

  $("#table1").tablesorter({
    sortList: [[1, 0]],
  });

  $("#table1").trigger("update");
}

// အသံဖိုင် ဖွင့်ပေးမည့် Function (click.mp3 / error.mp3)
function playSound(fileName) {
  const audio = new Audio("sound/" + fileName);
  audio.currentTime = 0;
  audio.play().catch((e) => console.log("Sound error:", e));
}
