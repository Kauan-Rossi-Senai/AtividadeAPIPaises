//nome -> name.common
//bandeira -> flags.png
//capital -> capital
//região -> region
//População -> population

const input = document.getElementById("searchInput");
const button = document.getElementById("searchButton");
const field = document.getElementById("info");

function showCountry(json){
    field.innerHTML = "";
    let card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
    <img src="${json.flags.png}" alt="Country Flag"></img>
    <p><strong>Nome:</strong> <i>${json.name.common}</i></p>
    <p><strong>Capital:</strong> <i>${json.capital}</i></p>
    <p><strong>Região:</strong> <i>${json.region}</i></p>
    <p><strong>População:</strong> <i>${json.population}</i></p>`;

    field.appendChild(card);
}

async function searchCountry(){
    field.innerHTML = "Loading..."
    const response = await fetch(`https://restcountries.com/v3.1/name/${input.value}`);
    if(!response.ok)
        alert("País não encontrado!");

    const json = await response.json();
    
    showCountry(json[0]);
}

button.addEventListener("click", searchCountry)
