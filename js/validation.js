import { store } from "../data/store.js";



async function verifierImage(url) {
    const image = new Image();
    image.src = url;

    return image.decode()
        .then(() => true)
        .catch(() => false)
}

export async function ValiderChamps() {
    const nom = document.getElementById("nom-plante").value;
    const nom_plante_scientifique = document.getElementById("nom-plante-scientifique").value;
    const Catégorie = document.getElementById("Catégorie").value;
    const Exposition = document.getElementById("Exposition").value;
    const Quantité = document.getElementById("Quantité").value;
    const Prix = document.getElementById("Prix").value;
    const watering = document.querySelector('input[name="watering"]:checked');
    const input_image = document.getElementById("image");
    const message_form = document.getElementById("message-form");
    const message_nom = document.getElementById("message-nom");
    const message_nom_scientifique = document.getElementById("message-nom-scientifique");
    const message_Quantité = document.getElementById("message-Quantité");
    const message_Prix = document.getElementById("message-Prix");
    const message_watering = document.getElementById("message-watering");
    const message_image = document.getElementById("message-image");


    message_form.textContent = "";


    store.check_valide_champs.valid_nom = /^[\p{L}0-9\s-]{4,}$/u.test(nom.trim());
    store.check_valide_champs.valid_nom_plante_scientifique = /^[A-Za-z0-9\s-]{4,}$/.test(nom_plante_scientifique.trim());
    store.check_valide_champs.valid_Quantité = (/^[0-9]+$/.test(Quantité)) && Quantité >= 0;
    store.check_valide_champs.valid_Prix = (/^[0-9]+(\.[0-9])?$/.test(Prix)) && Prix >= 0;
    store.check_valide_champs.valid_Exposition = Exposition !== "";
    store.check_valide_champs.valid_Catégorie = Catégorie !== "";

    message_nom_scientifique.textContent = "";

    message_Quantité.textContent = "";


    message_Prix.textContent = "";

    if (!watering) {
        message_watering.textContent = "vous devez choisir un watering";
        store.check_valide_champs.valid_watering = false;
    } else {
        message_watering.textContent = "";
        store.check_valide_champs.valid_watering = true;
    }

    // verefier image 
    const default_iamge = "https://i.pinimg.com/736x/f9/8e/a9/f98ea9802e05940138c9768839915665.jpg";
    const isValid_image = await verifierImage(input_image.value);
    

    if (!input_image.value.trim() || !isValid_image) {
        
        input_image.value = default_iamge;
        
        store.check_valide_champs.valid_image = true;
        
        message_image.textContent =""
    }
    else if (isValid_image) {
        store.check_valide_champs.valid_image = true;
        message_image.textContent =""
        
    }else {
        message_image.textContent = "url d'image est invalide lissez le vide si t'a pas un image";
        return ;
    }



    if (!store.check_valide_champs.valid_nom || !store.check_valide_champs.valid_nom_plante_scientifique || !store.check_valide_champs.valid_Catégorie || !store.check_valide_champs.valid_Exposition || !store.check_valide_champs.valid_Quantité || !store.check_valide_champs.valid_Prix || !store.check_valide_champs.valid_watering || !store.check_valide_champs.valid_image) {
        message_form.textContent = "vous devez Remplire tous les champs ...";
        message_form.className = "text-[#b11313]";
        return false;
    }

    return { id: crypto.randomUUID(), name: nom, scientificName: nom_plante_scientifique, category: Catégorie, exposition: Exposition, watering: watering.value, quantity: Quantité, price: Prix, image: input_image.value };

}