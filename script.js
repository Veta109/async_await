const url = "https://jsonplaceholder.typicode.com/comments";

let box = document.querySelector(".container");

async function getPosts() {
    try {
        let response = await fetch(url);
        let data = await response.json();
        data.forEach(el => {
            let div = document.createElement("div");
            div.classList.add("item");
            div.innerHTML = `
                <h3>Name: ${el.name}</h3>
                <p>Email: ${el.email}</p>
                <p>${el.body}</p>
            `
            box.append(div); 
        });
    } catch (error) {
        console.log(error);
    }
};

getPosts();