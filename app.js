const API_URL =
"https://lotto-max-api.shalashprakash.workers.dev";

function saveLuckyNumbers() {

    const nums =
        document.getElementById(
            "luckyNumbers"
        ).value;

    localStorage.setItem(
        "luckyNumbers",
        nums
    );

    alert("Lucky numbers saved!");
}

async function loadData() {

    const response =
        await fetch(API_URL);

    const data =
        await response.json();

    document.getElementById(
        "hot4"
    ).innerHTML = data.hot4
        .map(n =>
          `<div class="ball">${n.number}</div>`
        )
        .join("");

    document.getElementById(
        "hot10"
    ).innerHTML = data.hot10
        .map(n =>
          `${n.number} (${n.count})`
        )
        .join("<br>");

    document.getElementById(
        "cold10"
    ).innerHTML = data.cold10
        .map(n =>
          `${n.number} (${n.count})`
        )
        .join("<br>");

    document.getElementById(
        "tickets"
    ).innerHTML = data.tickets
        .map(ticket =>
          `<div class="ticket">${ticket.join(" - ")}</div>`
        )
        .join("");
}

if ("serviceWorker" in navigator) {

    navigator.serviceWorker.register(
        "/lotto-max-analyzer/service-worker.js"
    );
}

loadData();
