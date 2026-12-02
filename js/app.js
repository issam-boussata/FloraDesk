import { AfficherPlants } from './plants.js';
import { getPlants_local, setPlants_local } from "./service.js";
import { ValiderChamps } from "./validation.js";

async function getPlants() {
    try {
        const res = await fetch("./data/plants.json");
        if (!res.ok) {
            throw new Error("http error");
        }
        const data = await res.json();
        setPlants_local(data.plants)
        return data.plants;

    } catch (error) {
        console.error(error);
    }
}

document.getElementById("Ajouter_plante").addEventListener("click" , ()=>{
    document.getElementById("dialog").showModal() ;
    document.getElementById("titre_form").textContent = "Ajouter une plante" ;

})
document.getElementById("closeForm").addEventListener("click" , ()=>{
    document.getElementById("dialog").closest()
})

document.getElementById("formulaire").addEventListener("submit" , (e)=> {
    e.preventDefault() ;
    if (ValiderChamps()) {
        alert("ajouter")
    }
})

async function init() {
    const plants = getPlants_local() || await getPlants();
    AfficherPlants(plants);

}
init() ;