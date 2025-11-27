document.addEventListener("DOMContentLoaded", () => {
    const ROW = 5;
    const COL = 6;
    let seats = Array.from({ length: ROW }, () => Array(COL).fill(0));

    // 座席描画
    function renderSeats() {
        const seatsDiv = document.getElementById("seats");
        if (!seatsDiv) return;

        let html = "";
        for (let r = 0; r < ROW; r++) {
            for (let c = 0; c < COL; c++) {
                const state = seats[r][c];
                html += `<button class="${state === 0 ? 'free' : 'reserved'}"
                            onclick="toggle(${r}, ${c})">
                            ${r+1}-${c+1}
                         </button>`;
            }
            html += "<br>";
        }
        seatsDiv.innerHTML = html;
    }

    // 座席の0⇄1切り替え
    window.toggle = function(r, c) {
        seats[r][c] = seats[r][c] ? 0 : 1;
        renderSeats();
    }

    // 予約確定
    function reserveSeats() {
        const numInput = document.getElementById("numpeople");
        const message = document.getElementById("message");
        if (!numInput || !message) return;

        const num = parseInt(numInput.value);

        // 選択した座席をまとめる
        const selectedSeats = [];
        seats.forEach((rowArr, r) => {
            rowArr.forEach((s, c) => {
                if (s === 1) selectedSeats.push([r, c]);
            });
        });

        if (selectedSeats.length === 0) {
            message.textContent = "まず席を選択してください";
            return;
        }
        if (selectedSeats.length !== num) {
            message.textContent = `選択した席の数 (${selectedSeats.length}) と人数 (${num}) が一致していません`;
            return;
        }

        // Google Apps Script に1回だけ送信
        fetch("＜https://script.google.com/macros/s/AKfycbzySd81ewcbij3q6kHYxYR1AqLah35w513NQZNtIF9lJQZILxDIThPwyz6C8BRyA_Ls/exec＞", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                seats: selectedSeats,   // [[row,col],[row,col],...]
                numPeople: num,
                name: "ゲスト"
            })
        })
        .then(res => res.json())
        .then(data => console.log(data))
        .catch(err => console.error(err));

        message.textContent = "予約完了！";
    }

    const reserveBtn = document.getElementById("reserveBtn");
    if (reserveBtn) reserveBtn.addEventListener("click", reserveSeats);

    renderSeats();
});
