let row = document.querySelector('.row')
let genero = document.querySelector("#genero")
let especie = document.querySelector("#especie")
let busqueda = document.querySelector("#busqueda")
let personajesGlobal = []
let name = ""
let specie = "todos"
let gender = "todos"

function pintarColumnas(personajes) {
    let html = ""

    personajes.forEach(item => {
        html += ` <div class="card m-2"style="width: 18rem;">
             <img src="${item.image}"class="card-img-top">
             <div class="card-body">
                    <h5 class="card-title">${item.name}</h5>
                    <p class="card-text"> ${item.species}</p>
                     <p class="card-text"> ${item.gender}</p>
                       </div>
                      </div> `

    })

    return html

}

function obtenerPersonajes() {

    let urlBase =
        'https://rickandmortyapi.com/api'

    fetch(`${urlBase}/character`)

        .then(response => response.json()).then(personajes => {
            personajesGlobal = personajes.results
            row.innerHTML = pintarColumnas(personajesGlobal)
        })
        .catch(error => console.log(error))
}
genero.addEventListener("change", (event) => {
    gender = event.target.value
    filter(name, specie, gender)

})
especie.addEventListener("change", (event) => {
    specie = event.target.value
    filter(name, specie, gender)

})

busqueda.addEventListener(
    "keyup",
    (event) => {

        name =
            event.target.value

        filter(name, specie, gender)

    })

const filter = (name, specie, gender) => {
    let temporal = []
    temporal =
        personajesGlobal
            .filter(item => name != "" ? item.name.toLowerCase().includes(name.toLowerCase()) : item)
            .filter(item => specie != "todos" ? item.species == specie : item)
            .filter(item => gender != "todos" ? item.gender == gender : item)
    row.innerHTML =
        pintarColumnas(
            temporal
        )

}

obtenerPersonajes()