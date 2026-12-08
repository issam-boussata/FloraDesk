import { AfficherPlants } from './plants.js';
import { getPlants_local, setPlants_local } from "./service.js";
import { ValiderChamps } from "./validation.js";
import { store } from "../data/store.js";
import { statistique } from "./dashboard.js";
import { ObtenirMeteo } from "./weather.js";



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
        return false;
    }
}

// Show dialog
document.getElementById("Ajouter_plante").addEventListener("click", () => {
    document.getElementById("dialog").showModal();
    document.getElementById("titre_form").textContent = "Ajouter une plante";
    document.getElementById("button-modifier").setAttribute("hidden", "");
    document.getElementById("button-ajouter").removeAttribute("hidden");

})
// close dialog
function closeForm() {
    document.getElementById("formulaire").reset();
    document.getElementById("dialog").close();
}
document.getElementById("closeForm").addEventListener("click", () => { closeForm() })
document.getElementById("button-annuler").addEventListener("click", () => { closeForm() })

// ======= valider champs de form ====

document.getElementById("nom-plante").addEventListener("input", (e) => {
    const message_nom = document.getElementById("message-nom");

    if (!(e.target.value)) {
        message_nom.textContent = "le nom est obligatoire";
        store.check_valide_champs.valid_nom = false ;
    }
    else if (!(/^[\p{L}0-9\s-]{4,}$/u.test(e.target.value))) {
        message_nom.textContent = "le nom doit contient au minimum 4 lettres ";
        store.check_valide_champs.valid_nom = false ;
    }else {
        message_nom.textContent = "" ;
        store.check_valide_champs.valid_nom = true ;
    }
})
document.getElementById("nom-plante-scientifique").addEventListener("input", (e) => {
    const message_nom_scientifique = document.getElementById("message-nom-scientifique");
    if (!(e.target.value)) {
        message_nom_scientifique.textContent = "le nom scientifique est oblegatoire";
        store.check_valide_champs.valid_nom_plante_scientifique = false ;
    }
    else if (!(/^[A-Za-z0-9\s-]{4,}$/.test(e.target.value))) {
        message_nom_scientifique.textContent = "le nom scientifique doit contient au minimum 4 lettres";
        store.check_valide_champs.valid_nom_plante_scientifique = false ;
    }else{
        message_nom_scientifique.textContent = "" ;
        store.check_valide_champs.valid_nom_plante_scientifique = true ;
    }
})
document.getElementById("Catégorie").addEventListener("change", (e) => {
    const message_Catégorie = document.getElementById("message-Catégorie") ;
    if (!(e.target.value)) {
        message_Catégorie.textContent = "vous douvez choisir le categorie ";
        store.check_valide_champs.valid_Catégorie = false ;
    }else {
        message_Catégorie.textContent = "" ;
        store.check_valide_champs.valid_Catégorie = true ;
    }
})
document.getElementById("Exposition").addEventListener("change", (e) => {
    const message_Exposition = document.getElementById("message-Exposition") ;
    if (!(e.target.value)) {
        message_Exposition.textContent = "vous douvez choisir un exposition ";
        store.check_valide_champs.valid_Exposition = false ;
    }else {
        message_Exposition.textContent = "" ;
        store.check_valide_champs.valid_Exposition = true ;
    }
})
document.getElementById("Quantité").addEventListener("input", (e) => {
    const message_Quantité = document.getElementById("message-Quantité");
    if (!(e.target.value)) {
        message_Quantité.textContent = "entrer le quantité  ";
        store.check_valide_champs.valid_Quantité = false ;
    }
    else if (!(/^[0-9]+$/.test(e.target.value))) {
        message_Quantité.textContent = "le quantité doit étre un nombre ";
        store.check_valide_champs.valid_Quantité = false ;
    }
    else if (e.target.value < 0) {
        message_Quantité.textContent = "le quantité doit étre superieure ou egale à 0 ";
        store.check_valide_champs.valid_Quantité = false ;
    }else {
        message_Quantité.textContent = ""
        store.check_valide_champs.valid_Quantité = true ;
    }
})
document.getElementById("Prix").addEventListener("input", (e) => {
    const message_Prix = document.getElementById("message-Prix");
    if (!(e.target.value)) {
        message_Prix.textContent = "entrer le prix   ";
        store.check_valide_champs.valid_Prix = false ;
    }
    else if (!(/^[0-9]+(\.[0-9])?$/.test(e.target.value))) {
        message_Prix.textContent = "le prix doit étre un nombre decimal et positif ";
        store.check_valide_champs.valid_Prix = false ;
    }else {
        message_Prix.textContent = "" ;
        store.check_valide_champs.valid_Prix = true ;
    }
})
document.getElementById("image").addEventListener("input", (e) => {
    const message_image = document.getElementById("message-image");
    if (!(e.target.value)) {
        message_image.textContent = "image est optionnelle";
        message_image.className = "text-[#3C463F]" ;
        store.check_valide_champs.valid_image = true ;
    } else if (!(/^https:\/\//.test(e.target.value))) {
        message_image.textContent = "le lien d'image doit commencer par https://...";
        message_image.className = "text-[#e11212]" ;
        store.check_valide_champs.valid_image = false ;
    }else {
        message_image.textContent = "" ;
    }
})

// ajouter une plante
document.getElementById("formulaire").addEventListener("submit", async (e) => {
    e.preventDefault();
    const nouvellPlante = await ValiderChamps()
    
    if (nouvellPlante) {

        // store.Plants.push(ValiderChamps());
        store.Plants.unshift(nouvellPlante);
        setPlants_local(store.Plants);
        statistique(store.Plants);
        AfficherPlants(store.Plants);
        
        closeForm();

        const message_cartes = document.getElementById("message-cartes");
        message_cartes.textContent = "cette plante est Ajouter avec sacces";
        message_cartes.className = "text-[#072b06] p-6 bg-[#116d0d2a]";
        setTimeout(() => {
            message_cartes.textContent = "";
            message_cartes.className = "";
        }, 3000)
    }
})

// Modifier Plante
document.getElementById("button-modifier").addEventListener("click", async () => {

    const nouvellPlante = await ValiderChamps()

    if (!nouvellPlante) return;

    if (store.plante_id_modifier === null) return;

    nouvellPlante.id = store.plante_id_modifier ;


    let newPlants = store.Plants.map(plant => plant.id === store.plante_id_modifier ? nouvellPlante : plant);
    store.Plants = newPlants;

    setPlants_local(store.Plants);

    AfficherPlants(store.Plants);
    statistique(store.Plants);
    closeForm();
    const message_cartes = document.getElementById("message-cartes");
    message_cartes.textContent = "cette plante est Modifier avec sacces";
    message_cartes.className = "text-[#072b06] p-6 bg-[#116d0d2a]";
    setTimeout(() => {
        message_cartes.textContent = "";
        message_cartes.className = "";
    }, 3000)


})


// rechercher une ville pour get meteo
document.getElementById("ville").addEventListener("input", (e) => {
    ObtenirMeteo((e.target.value).trim());
})

// ============ filtrage ===========
//  rechercher par nom ou nom sientiphique
document.getElementById("searsh").addEventListener("input", () => {
    AfficherPlants(store.Plants);
})
// filtrer par categorie
document.getElementById("filter-categorie").addEventListener("change", () => {
    AfficherPlants(store.Plants);
})
// trie par nom , quantie et prix 
document.getElementById("trie").addEventListener("change", () => {
    AfficherPlants(store.Plants);
})
//  rénitialiser les champs de filtrage 
document.getElementById("Renitialiser").addEventListener("click", () => {
    document.getElementById("form-filter").reset();
    AfficherPlants(store.Plants);
})

// fonction init
async function init() {
    store.Plants = getPlants_local() || await getPlants();
    if (store.Plants) {
        // fonction d'afficher tableau de bord
        statistique(store.Plants);
        // enregesrer les plantes en localStorage
        setPlants_local(store.Plants)
    }

    // afficher les plantes
    AfficherPlants(store.Plants);


    // afficher meteo
    ObtenirMeteo();

}
init();