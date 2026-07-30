function analyzeText() {
    const text = document.getElementById("textInput").value;

    fetch("/analyze", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: text })
    })
    .then(res => res.json())
    .then(data => {

        let resultHTML = text;
        let tableBody = "";
        let stats = {};

        data.entities.forEach(ent => {
            // Highlight text
            resultHTML = resultHTML.replace(
                ent.text,
                `<span class="${ent.label}">${ent.text}</span>`
            );

            // Table
            tableBody += `
                <tr>
                    <td>${ent.text}</td>
                    <td>${ent.label}</td>
                </tr>
            `;

            // Stats
            stats[ent.label] = (stats[ent.label] || 0) + 1;
        });

        // Display
        document.getElementById("result").innerHTML = resultHTML;
        document.querySelector("#entityTable tbody").innerHTML = tableBody;

        let statsHTML = "";
        for (let key in stats) {
            statsHTML += `<p>${key}: ${stats[key]}</p>`;
        }
        document.getElementById("stats").innerHTML = statsHTML;
    });
}