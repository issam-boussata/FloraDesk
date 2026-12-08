import { store } from "../data/store.js";

export function ValiderChamps() {
    const nom = document.getElementById("nom-plante").value;
    const nom_plante_scientifique = document.getElementById("nom-plante-scientifique").value;
    const Catégorie = document.getElementById("Catégorie").value;
    const Exposition = document.getElementById("Exposition").value;
    const Quantité = document.getElementById("Quantité").value;
    const Prix = document.getElementById("Prix").value;
    const watering = document.querySelector('input[name="watering"]:checked') ;
    let image = document.getElementById("image").value;
    const message_form = document.getElementById("message-form");
    const message_nom = document.getElementById("message-nom");
    const message_nom_scientifique = document.getElementById("message-nom-scientifique");
    const message_Quantité = document.getElementById("message-Quantité");
    const message_Prix = document.getElementById("message-Prix");
    const message_watering = document.getElementById("message-watering");
    const message_image = document.getElementById("message-image");
    
    // message_form.textContent = "";
    // message_nom.textContent = "";
    // message_nom_scientifique.textContent = "";
    // message_Quantité.textContent = "";
    // message_Prix.textContent = "";
    // message_image.textContent = "";
    // message_watering.textContent = "";
    
    
    
    message_form.textContent = "";
    
    if ((/^[\p{L}0-9\s-]{4,}$/u.test(nom))) {
        
        store.check_valide_champs.valid_nom = true ;
        // message_nom.textContent = "le nom doit contient au minimum 4 lettres";
        // return false;
    }
    // message_nom.textContent = "";
    if ((/^[A-Za-z0-9\s-]{4,}$/.test(nom_plante_scientifique))) {
        store.check_valide_champs.valid_nom_plante_scientifique = true ;
        // message_nom_scientifique.textContent = "le nom scientifique doit contient au minimum 4 lettres";
        // return false;
    }
    message_nom_scientifique.textContent = "";
    if ((/^[0-9]+$/.test(Quantité)) && Quantité >= 0) {
        store.check_valide_champs.valid_Quantité = true ;
        // message_Quantité.textContent = "le quantité doit étre superieure ou egale à 0 ";
        // return false;
    }
    message_Quantité.textContent = "";
    
    if ((/^[0-9]+(\.[0-9])?$/.test(Prix)) && Prix >= 0) {
        store.check_valide_champs.valid_Prix = true ;
        // message_Prix.textContent = "le prix doit étre positif ";
        // return false;
    }
    message_Prix.textContent = "";
    if ((/^\https:\/\//.test(image))) {
        store.check_valide_champs.valid_image = true ;
        // message_image.textContent = "le lien d'image doit commencer par https://...";
        // return false;
    }
    if (!watering) {
        message_watering.textContent = "vous devez choisir un watering" ;
        return false ;
    }else {
        store.check_valide_champs.valid_watering = true ;
    }
    message_image.textContent = "";
    if (!image.value) {
        image = "https://i.pinimg.com/736x/f9/8e/a9/f98ea9802e05940138c9768839915665.jpg";
        store.check_valide_champs.valid_image = true ;
    }else if((/^https:\/\//.test(e.target.value))){

        store.check_valide_champs.valid_image = true ;
    }else {

        store.check_valide_champs.valid_image = false ;
    }
    
    if (!store.check_valide_champs.valid_nom || !store.check_valide_champs.valid_nom_plante_scientifique || !store.check_valide_champs.valid_Catégorie || !store.check_valide_champs.valid_Exposition || !store.check_valide_champs.valid_Quantité || !store.check_valide_champs.valid_Prix  || !store.check_valide_champs.valid_watering || !store.check_valide_champs.valid_image) {
        message_form.textContent = "vous devez Remplire tous les champs ...";
        message_form.className = "text-[#b11313]";
        return false;
    }
        
    return { id:crypto.randomUUID() , name: nom , scientificName:nom_plante_scientifique , category:Catégorie , exposition:Exposition , watering:watering.value , quantity:Quantité , price:Prix , image:image};
    
}