//SUGERENCIAS
const home = document.querySelector(".result");
home.classList.add("home");

document.addEventListener("DOMContentLoaded", () => {
    axios.get("https://api.tvmaze.com/search/shows?q=friends")
        .then((response) => {
            
            const titleResult = document.querySelector(".title-result");
            titleResult.style.display = "block";
            titleResult.textContent = ("Series que podrían interesarte:");

                for (let item of response.data){

                    //TARJETA
                    const card = document.createElement("div");
                    card.classList.add("card");

                    const title = document.createElement("h2");
                    const infoMovie = document.createElement("div");
                    infoMovie.classList.add("infoMovie");
                    title.textContent = item.show.name
                                        
                    //IMAGENES
                    const imagen = document.createElement("img");
                    if(item.show.image){
                        imagen.src = item.show.image.medium;
                    }

                    //INFO
                    const info = document.createElement("div");
                    info.classList.add("info");

                    const info1 = document.createElement("p");
                    const info2 = document.createElement("p");
                    info1.textContent = "Score:" + "\n" + item.score 
                    info2.textContent = "Language: " + "\n" + item.show.language

                    info.appendChild(info1);
                    info.appendChild(info2);

                    infoMovie.appendChild(imagen);
                    infoMovie.appendChild(info);
                                                           
                    card.appendChild(title);
                    card.appendChild(infoMovie);
                    
                    home.appendChild(card);
                }             

        }).catch((error) => {
                console.log(error);
            });
       search.value = "";
    });


const search = document.querySelector("#search");

search.addEventListener("keypress", (event) => {
    if(event.key === "Enter"){
        if(search.value === "") return;
        
        console.log("Buscando: " + search.value);
        const saveValue = search.value;

        axios.get("https://api.tvmaze.com/search/shows?q=" + saveValue)
            .then((response) => {
                
                const titleResult = document.querySelector(".title-result");
                titleResult.style.display = "block";
                titleResult.textContent = (`Resultado de busqueda para: ${saveValue} (${response.data.length} resultados)`);

                console.log(response.data);
                const resultado = document.querySelector(".result");
                resultado.innerHTML = "";

                if(response.data.length === 0) {
                    resultado.innerHTML = '<h2 class="none-result">No se encontraron resultados</h2>';
                    return;
                }

                for (let item of response.data){

                    //TARJETA
                    const card = document.createElement("div");
                    card.classList.add("card");

                    const title = document.createElement("h2");
                    const infoMovie = document.createElement("div");
                    infoMovie.classList.add("infoMovie");
                    title.textContent = item.show.name
                                        
                    //IMAGENES
                    const imagen = document.createElement("img");
                    if(item.show.image){
                        imagen.src = item.show.image.medium;
                    }

                    //INFO
                    const info = document.createElement("div");
                    info.classList.add("info");

                    const info1 = document.createElement("p");
                    const info2 = document.createElement("p");
                    info1.textContent = "Score:" + "\n" + item.score 
                    info2.textContent = "Language: " + "\n" + item.show.language

                    info.appendChild(info1);
                    info.appendChild(info2);

                    infoMovie.appendChild(imagen);
                    infoMovie.appendChild(info);
                                                           
                    card.appendChild(title);
                    card.appendChild(infoMovie);
                    
                    resultado.appendChild(card);
                }             

            })
            .catch((error) => {
                console.log(error);
            });
       search.value = "";
    }
    
});

