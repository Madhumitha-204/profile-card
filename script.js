async function generateCard() {

    let name = document.getElementById("name").value;
    let bio = document.getElementById("bio").value;
    let image = document.getElementById("image").value;

    const response = await fetch("http://localhost:3000/profile", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            bio,
            image
        })
    });

    const data = await response.json();

    document.getElementById("card").innerHTML = `
        <div style="
            border:1px solid #ccc;
            padding:20px;
            margin-top:20px;
            display:inline-block;
            background:white;
            border-radius:15px;
            width:220px;
            text-align:center;
        ">
            <img src="${data.image}"
                 width="150"
                 height="150"
                 style="object-fit:cover;border-radius:50%;">

            <h3>${data.name}</h3>
            <p>${data.bio}</p>
        </div>
    `;
}