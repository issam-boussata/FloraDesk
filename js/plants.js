import { setPlants_local } from "../js/service.js";
import { Plants } from "./app.js";

export function AfficherPlants(plants) {
    const cartes = document.getElementById("cartes");
    cartes.innerHTML = "";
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


        containner_plant.className = "bg-[#FFFFFF] relative border rounded-xl ";
        image.className = "rounded-t-xl ";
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


function SupprimerPlante(plante_id) {
    let plants = Plants.filter(plante => plante.id != plante_id);
    setPlants_local(plants);

    const message_cartes = document.getElementById("message-cartes");

    message_cartes.textContent = "cette plante est S avec sacces";
    message_cartes.className = "text-[#072b06] bg-[#116d0d2a]";
    setTimeout(() => {
        message_cartes.textContent = "";
        document.getElementById("dialog").close();
    }, 3000)

    AfficherPlants(plants);
}