import { setPlants_local } from "../js/service.js";
import { store } from "../data/store.js";
import { gererPlants } from "./filters.js";
import { statistique } from "./dashboard.js";

export function AfficherPlants(plants_data) {
    
    const message_error_plants = document.getElementById("message-error-plants");
    const chargement_plants = document.getElementById("chargement-plants");
    const message_aucun_plants = document.getElementById("message-aucun-plants");

    if (plants_data === false) {
        message_aucun_plants.hidden = true;
        chargement_plants.hidden = true;
        message_error_plants.hidden = false;
        return ;
    }

    let plants = gererPlants(plants_data);


    const cartes = document.getElementById("cartes");
    cartes.innerHTML = "";
    const total_plants = document.getElementById("total-plants");
    total_plants.textContent = plants.length + " plante " ;
    total_plants.className = "bg-[#299444] text-lg px-3 rounded-2xl";


    if (plants.length == 0) {
        message_aucun_plants.hidden = false;
        chargement_plants.hidden = true;
        message_error_plants.hidden = true;

    } else {
        message_aucun_plants.hidden = true;
        chargement_plants.hidden = true;
        message_error_plants.hidden = true;

        plants.forEach(plant => {
            const containner_plant = document.createElement("article");
            const image = document.createElement("img");
            const div_content = document.createElement("div");
            const name = document.createElement("h4");
            const name_scientiphique = document.createElement("h6");
            const div_names = document.createElement("div");
            const message_cretique = document.createElement("p");
            const categorie = document.createElement("p");
            const Exposition = document.createElement("p");
            const div_quantité_prix = document.createElement("div");
            const quantité = document.createElement("p");
            const prix = document.createElement("p");
            const div_btns = document.createElement("div");
            const btn_modifier = document.createElement("button");
            const btn_supprimer = document.createElement("button");

            image.src = plant.image;
            image.alt = plant.name;
            name.textContent = plant.name;
            name_scientiphique.textContent = plant.scientificName;
            message_cretique.textContent = plant.quantity <= 5 ? "stock crétique" : "En stock";
            categorie.textContent = "categorie : " + plant.category;
            Exposition.textContent = "Exposition : " + plant.exposition;
            quantité.textContent = " quantity : " + plant.quantity + " unités";
            prix.textContent = "Prix : " + plant.price + " DH";
            btn_modifier.textContent = "Modifier";
            btn_supprimer.textContent = "Supprimer";


            btn_supprimer.addEventListener("click", () => {
                SupprimerPlante(plant.id)
            })
            btn_modifier.addEventListener("click", () => {
                Remplire_form(plant);
            })


            containner_plant.className = "bg-[#FFFFFF] relative border border-[#E5EAE4] rounded-xl ";
            image.className = "rounded-t-xl h-[389.775px] w-full ";
            message_cretique.className = `absolute top-1 right-3 rounded-md px-4 text-[#FFFFFF] ${plant.quantity > 5 ? "bg-[#247A45]" : "bg-[#da0000c0]"}`;
            div_content.className = "px-4 my-3 space-y-4";
            div_names.className = " flex justify-between ";
            name.className = " font-bold text-2xl ";
            div_quantité_prix.className = " flex justify-around border-t-1 pt-3 ";
            div_btns.className = " w-fit mx-auto my-6 "
            btn_modifier.className = " border rounded-lg px-6 mx-2 text-[#173D32]";
            btn_supprimer.className = " border rounded-lg px-6 mx-2 text-[#8F3A20]";


            div_quantité_prix.append(quantité, prix);
            div_btns.append(btn_modifier, btn_supprimer);
            div_names.append(name, name_scientiphique)
            div_content.append(div_names, categorie, Exposition, div_quantité_prix, div_btns)
            containner_plant.append(image, message_cretique, div_content);
            cartes.append(containner_plant);
        });
    }
}


function SupprimerPlante(plante_id) {
    if (window.confirm("voulez vous supprimer cette plante !")) {

        store.Plants = store.Plants.filter(plante => String(plante.id) !== String(plante_id));
        setPlants_local(store.Plants);

        const message_cartes = document.getElementById("message-cartes");

        message_cartes.textContent = "cette plante est SUpprimer avec sacces";
        message_cartes.className = "text-[#072b06] bg-[#116d0d2a]";

        AfficherPlants(store.Plants);
        statistique(store.Plants);
        setTimeout(() => {
            message_cartes.textContent = "";
            document.getElementById("dialog").close();
        }, 3000)

    }
}


function Remplire_form(plante) {

    document.getElementById("dialog").showModal();
    document.getElementById("titre_form").textContent = "Modifier une plante";
    document.getElementById("button-ajouter").setAttribute("hidden", "");
    document.getElementById("button-modifier").removeAttribute("hidden");

    const nom = document.getElementById("nom-plante");
    const nom_plante_scientifique = document.getElementById("nom-plante-scientifique");
    const Catégorie = document.getElementById("Catégorie");
    const Exposition = document.getElementById("Exposition");
    const Quantité = document.getElementById("Quantité");
    const Prix = document.getElementById("Prix");
    const watering = document.querySelector(`input[name="watering"][value="${plante.watering}"]`);
    const image = document.getElementById("image");

    store.plante_id_modifier = plante.id;

    nom.value = plante.name;
    nom_plante_scientifique.value = plante.scientificName;
    Catégorie.value = plante.category;
    Exposition.value = plante.exposition;
    Quantité.value = plante.quantity;
    Prix.value = plante.price;
    image.value = plante.image;
    if (watering) watering.checked = true;

}