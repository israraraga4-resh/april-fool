document.getElementById("prankForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const color = document.getElementById("color").value;

    const response = await fetch("/prank", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, color })
    });

    const data = await response.json();

    document.body.style.backgroundColor = data.color;

    document.getElementById("result").innerHTML = `
        <h2>${data.message}</h2>
        <img src="${data.image}" />
    `;
});
