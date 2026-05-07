async function getUser() {
    const loading = document.getElementById("loading");
    const userDiv = document.getElementById("user");

    loading.innerText = "Loading...";
    userDiv.classList.add("hidden");

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
        const data = await response.json();

        userDiv.innerHTML = `
            <p><b>Name:</b> ${data.name}</p>
            <p><b>Email:</b> ${data.email}</p>
            <p><b>Phone:</b> ${data.phone}</p>
            <p><b>Website:</b> ${data.website}</p>
        `;

        loading.classList.add("hidden");
        userDiv.classList.remove("hidden");

    } catch (error) {
        loading.innerText = "Failed to load data";
        console.error(error);
    }
}


setTimeout(getUser, 5000);
