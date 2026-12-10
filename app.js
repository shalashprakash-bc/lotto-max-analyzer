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
  "stats"
).innerHTML = `
  <strong>Draws Analyzed:</strong>
  ${data.drawsAnalyzed}

  <br><br>

  <strong>Updated:</strong>
  ${new Date(
     data.updated
  ).toLocaleString('en-CA', {
  dateStyle: 'medium',
  timeStyle: 'short'
})}
`;
    
    document.getElementById(
  "recommended"
).innerHTML =
  data.tickets[0].join(" - ");
    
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
    .map((ticket,index) =>

      `<div class="ticket">

        <strong>
          ${
 index === 0 ? "🔥 Hot Ticket 1" :
 index === 1 ? "🔥 Hot Ticket 2" :
 index === 2 ? "⚖️ Balanced Ticket 1" :
 index === 3 ? "⚖️ Balanced Ticket 2" :
 "❄️🔥 Hot + Cold Ticket"
}
        </strong>
        
        <br><br>

        ${ticket.join(" - ")}

      </div>`

    )
    .join("");
}

if ("serviceWorker" in navigator) {

    navigator.serviceWorker.register(
        "/lotto-max-analyzer/service-worker.js"
    );
}

loadData();
