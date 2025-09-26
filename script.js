
const pokemonInput = document.getElementById('pokemon-input');
const searchButton = document.getElementById('search-button');
const resultContainer = document.getElementById('result-container');
const errorContainer = document.getElementById('error-container');


searchButton.addEventListener('click', () => {
    
    const pokemonIdentifier = pokemonInput.value.toLowerCase();
    if (pokemonIdentifier) {
        getPokemonData(pokemonIdentifier);
    } else {
        alert('Por favor, digite o nome ou número de um Pokémon.');
    }
});

async function getPokemonData(identifier) {

    resultContainer.classList.add('hide');
    errorContainer.classList.add('hide');

    const apiUrl = `https://pokeapi.co/api/v2/pokemon/${identifier}`;

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error('Pokémon não encontrado');
        }

        const data = await response.json();
        displayPokemon(data);

    } catch (error) {
        console.error('Erro ao buscar dados:', error);
        errorContainer.classList.remove('hide');
    }
}

function displayPokemon(data) {

    resultContainer.innerHTML = '';

    const name = data.name;
    const id = data.id;
    const imageUrl = data.sprites.front_default;
    const types = data.types.map(typeInfo => typeInfo.type.name);
    const height = data.height / 10;
    const weight = data.weight / 10;

    const typesHtml = types.map(type => `<span class="type ${type}">${type}</span>`).join('');

    const pokemonHTML = `
        <div class="pokemon-card">
            <h2>${name} (#${id})</h2>
            <img src="${imageUrl}" alt="Imagem do ${name}">
            <div class="types">
                ${typesHtml}
            </div>
            <div class="info">
                <div>
                    <h3>Altura</h3>
                    <p>${height} m</p>
                </div>
                <div>
                    <h3>Peso</h3>
                    <p>${weight} kg</p>
                </div>
            </div>
        </div>
    `;

    resultContainer.innerHTML = pokemonHTML;
    resultContainer.classList.remove('hide');
}