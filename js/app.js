import { AfficherPlants } from './plants.js';
import { getPlants_local, setPlants_local } from "./service.js";
import { ValiderChamps } from "./validation.js";

let Plants = [] ;

async function getPlants() {
    try {
        const res = await fetch("./data/plants.json");
        if (!res.ok) {
            throw new Error("http error");
        }
        const data = await res.json();
        return data.plants ;

    } catch (error) {
        console.error(error);
    }
}

// Sshow dialog
document.getElementById("Ajouter_plante").addEventListener("click" , ()=>{
    document.getElementById("dialog").showModal() ;
    document.getElementById("titre_form").textContent = "Ajouter une plante" ;

})
// close dialog
document.getElementById("closeForm").addEventListener("click" , ()=>{
    document.getElementById("dialog").close() ;
})

// ajouter une plante
document.getElementById("formulaire").addEventListener("submit" , (e)=> {
    e.preventDefault() ;
    if (ValiderChamps()) {
        Plants.push(ValiderChamps()) ;
        setPlants_local(Plants) ;
        document.getElementById("message-form").textContent = "cette plante est ajouter avec sacces" ;
        document.getElementById("message-form").className = "text-[#072b06] bg-[#116d0d2a]" ;
        setTimeout(()=>{
            document.getElementById("message-form").textContent = "" ;
            document.getElementById("dialog").close() ;
        },3000)
    }
})




async function init() {
    Plants = getPlants_local() || await getPlants();
    setPlants_local(Plants)
    AfficherPlants(Plants);

}
init() ;