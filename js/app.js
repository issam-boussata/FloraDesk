import { AfficherPlants } from './plants.js';
import { getPlants_local, setPlants_local } from "./service.js";
import { ValiderChamps } from "./validation.js";
import { store } from "./store.js";
import { statistique } from "./dashboard.js";



async function getPlants() {
    try {
        const res = await fetch("./data/plants.json");
        if (!res.ok) {
            throw new Error("http error");
        }
        const data = await res.json();
        return data.plants;

    } catch (error) {
        console.error(error);
    }
}

// Sshow dialog
document.getElementById("Ajouter_plante").addEventListener("click", () => {
    document.getElementById("dialog").showModal();
    document.getElementById("titre_form").textContent = "Ajouter une plante";
    document.getElementById("button-modifier").setAttribute("hidden", "");
    document.getElementById("button-ajouter").removeAttribute("hidden");

})
// close dialog
function closeForm() {
    document.getElementById("formulaire").reset() ;
    document.getElementById("dialog").close();
}
document.getElementById("closeForm").addEventListener("click", () => {closeForm()})
document.getElementById("button-annuler").addEventListener("click", () => {closeForm()})

// ajouter une plante
document.getElementById("formulaire").addEventListener("submit", (e) => {
    e.preventDefault();
    if (ValiderChamps()) {
        store.Plants.push(ValiderChamps());
        setPlants_local(store.Plants);
        document.getElementById("message-form").textContent = "cette plante est ajouter avec sacces";
        document.getElementById("message-form").className = "text-[#072b06] bg-[#116d0d2a]";
        setTimeout(() => {
            document.getElementById("message-form").textContent = "";
            document.getElementById("dialog").close();
        }, 3000)
    }
})

// Modifier Plante
document.getElementById("button-modifier").addEventListener("click", () => {
    
    if (!ValiderChamps()) return;
    
    if (store.plante_id_modifier === null) return ;
    

    let newPlants = store.Plants.map(plant => plant.id === store.plante_id_modifier ? ValiderChamps() : plant);
    store.Plants = newPlants;
    setPlants_local(store.Plants);

    const message_cartes = document.getElementById("message-cartes");

    document.getElementById("dialog").close();
    AfficherPlants(store.Plants);
    message_cartes.textContent = "cette plante est Modifier avec sacces";
    message_cartes.className = "text-[#072b06] bg-[#116d0d2a]";
    setTimeout(() => {
        message_cartes.textContent = "";
    }, 3000)


})

async function init() {
    store.Plants = getPlants_local() || await getPlants();
    setPlants_local(store.Plants)
    AfficherPlants(store.Plants);

    statistique(store.Plants)

}
init();