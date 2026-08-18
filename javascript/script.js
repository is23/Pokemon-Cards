async function loadArray() {
  try {
    // 1. Fetch the JSON file
    const response = await fetch('../data/pokemon_data.json');
    
    // 2. Automatically parse it into a JavaScript array/object
    const dataArray = await response.json();
    
    // 3. Use the array
    //console.log(dataArray); 

    const container = document.querySelector("#main-container");
    const template = document.querySelector("#card-template");
    
    let counter = 1;

    console.log(dataArray);

    dataArray.forEach(item => {
        const clone = template.content.cloneNode(true);
  
        // Find the sub-elements inside the clone and populate text
        //pokemon number
        clone.querySelector(".pokemon-number").textContent = "#" + counter;

        //pokemon name
        clone.querySelector(".pokemon-name").textContent = item.name.charAt(0).toUpperCase() + item.name.slice(1);

        //pokemon image
        const pokemonImage = clone.querySelector(".img-new");
        // 2. Change the source path
        pokemonImage.src = "/images/allPokemonImages/image" + counter + ".png";

        clone.querySelector(".type-pokemon").textContent = item.types[0].type.name.charAt(0).toUpperCase() + item.types[0].type.name.slice(1);
        
        clone.querySelector(".type-color-placeholder").classList.add(item.types[0].type.name);
        clone.querySelector(".type-name-color-placeholder").classList.add(item.types[0].type.name + "-linear");
        
        clone.querySelector('.progress-bar-hp').classList.add(item.types[0].type.name + "-linear");
        clone.querySelector(".progress-bar-attack").classList.add(item.types[0].type.name + "-linear");
        clone.querySelector(".progress-bar-defense").classList.add(item.types[0].type.name + "-linear");
        clone.querySelector(".progress-bar-sp-attack").classList.add(item.types[0].type.name + "-linear");
        clone.querySelector(".progress-bar-sp-defense").classList.add(item.types[0].type.name + "-linear");
        clone.querySelector(".progress-bar-speed").classList.add(item.types[0].type.name + "-linear");

        clone.querySelector(".stat-number-hp").textContent = item.stats[0].base_stat
        clone.querySelector(".stat-number-attack").textContent = item.stats[1].base_stat
        clone.querySelector(".stat-number-defense").textContent = item.stats[2].base_stat
        clone.querySelector(".stat-number-sp-attack").textContent = item.stats[3].base_stat
        clone.querySelector(".stat-number-sp-defense").textContent = item.stats[4].base_stat
        clone.querySelector(".stat-number-speed").textContent = item.stats[5].base_stat

        clone.querySelector(".progress-bar-hp").style.width = (item.stats[0].base_stat/2).toString() + '%';
        clone.querySelector(".progress-bar-attack").style.width = (item.stats[1].base_stat/2).toString() + '%';
        clone.querySelector(".progress-bar-defense").style.width = (item.stats[2].base_stat/2).toString() + '%';
        clone.querySelector(".progress-bar-sp-attack").style.width = (item.stats[3].base_stat/2).toString() + '%';
        clone.querySelector(".progress-bar-sp-defense").style.width = (item.stats[4].base_stat/2).toString() + '%';
        clone.querySelector(".progress-bar-speed").style.width = (item.stats[5].base_stat/2).toString() + '%';
        // Insert the fully populated clone into your live webpage

        
        container.appendChild(clone);
        counter += 1;
    });
  } catch (error) {
    console.error("Error loading JSON file:", error);
  }
}

loadArray();
