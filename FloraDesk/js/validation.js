import { store } from "../data/store.js";

export function ValiderChamps() {
    const nom = document.getElementById("nom-plante").value;
    const nom_plante_scientifique = document.getElementById("nom-plante-scientifique").value;
    const Catégorie = document.getElementById("Catégorie").value;
    const Exposition = document.getElementById("Exposition").value;
    const Quantité = document.getElementById("Quantité").value;
    const Prix = document.getElementById("Prix").value;
    const watering = document.querySelector('input[name="watering"]:checked') ;
    const image = document.getElementById("image").value;
    const message_form = document.getElementById("message-form");
    const message_nom = document.getElementById("message-nom");
    const message_nom_scientifique = document.getElementById("message-nom-scientifique");
    const message_Quantité = document.getElementById("message-Quantité");
    const message_Prix = document.getElementById("message-Prix");
    const message_watering = document.getElementById("message-watering");
    const message_image = document.getElementById("message-image");
    
    message_form.textContent = "";
    message_nom.textContent = "";
    message_nom_scientifique.textContent = "";
    message_Quantité.textContent = "";
    message_Prix.textContent = "";
    message_image.textContent = "";
    message_watering.textContent = "";
    
    if (image.value) {
        store.check_valide_champs.valid_image = true ;
    }
    
    if (!store.check_valide_champs.valid_nom || !store.check_valide_champs.valid_nom_plante_scientifique || !store.check_valide_champs.valid_Catégorie || !store.check_valide_champs.valid_Exposition || !store.check_valide_champs.valid_Quantité || !store.check_valide_champs.valid_Prix   || !store.check_valide_champs.valid_image) {
        message_form.textContent = "vous devez Remplire tous les champs ...";
        message_form.className = "text-[#b11313]";
        return false;
    }
    
    if (!watering) {
        message_watering.textContent = "vous devez choisir un watering" ;
        return false ;
    }
    message_form.textContent = "";



    // if (!(/^[\p{L}0-9\s-]{4,}$/u.test(nom))) {
    //     message_nom.textContent = "le nom doit contient au minimum 4 lettres";
    //     return false;
    // }
    // message_nom.textContent = "";
    // if (!(/^[A-Za-z0-9\s-]{4,}$/.test(nom_plante_scientifique))) {
    //     message_nom_scientifique.textContent = "le nom scientifique doit contient au minimum 4 lettres";
    //     return false;
    // }
    // message_nom_scientifique.textContent = "";
    // if (!(/^[0-9]+$/.test(Quantité)) || Quantité < 0) {
    //     message_Quantité.textContent = "le quantité doit étre superieure ou egale à 0 ";
    //     return false;
    // }
    // message_Quantité.textContent = "";

    // if (!(/^[0-9]+(\.[0-9])?$/.test(Prix)) || Prix < 0) {
    //     message_Prix.textContent = "le prix doit étre positif ";
    //     return false;
    // }
    // message_Prix.textContent = "";
    // if (!(/^\https:\/\//.test(image))) {
    //     message_image.textContent = "le lien d'image doit commencer par https://...";
    //     return false;
    // }
    // message_image.textContent = "";
    


    return { id:crypto.randomUUID() , name: nom , scientificName:nom_plante_scientifique , category:Catégorie , exposition:Exposition , watering:watering.value , quantity:Quantité , price:Prix , image:image};

}