const apiUrl = "https://rickandmortyapi.com/api/character";

function makeCard (character) {
    const {name, status, image} = character;
    const cardsContainer = document.querySelector(".cards-container");

    const title = document.createElement("h5");
    title.textContent = name;

    const characterStatus = document.createElement("p");
    characterStatus.textContent = status;
    if(status == "Alive") characterStatus.style.color = "green";
    else characterStatus.style.color = "gray";

    const characterImage = document.createElement("img");
    characterImage.src = image;
    characterImage.width = 200;

    const Card = document.createElement("div");
    Card.appendChild(title);
    Card.appendChild(characterImage);
    Card.appendChild(characterStatus);
    Card.style.backgroundColor = "blue";

    cardsContainer.appendChild(Card);
}

async function getCharacters () {
    try {
        const response = await fetch(apiUrl);
        const { results } = await response.json();

        for(let i = 0; 1 < results.length; i++) {
            makeCard(results[i]);
        }
    }  catch (error) {
        console.error(error);
    }
}

getCharacters();