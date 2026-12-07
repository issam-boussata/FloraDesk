import { store } from "../data/store.js";
import { AfficherPlants } from './plants.js';


function rechercher(Plants_filter, searsh) {

    return Plants_filter.filter(Plant =>
        Plant.name.toLowerCase().includes(searsh.trim().toLowerCase())
        ||
        Plant.scientificName.toLowerCase().includes(searsh.trim().toLowerCase())

    )


}

function filterCategorie(Plants_filter, categorie) {

    if (categorie === "tous") return Plants_filter;

    return Plants_filter.filter(Plant => Plant.category.toLowerCase() == categorie.toLowerCase())

}

function triePlants(Plants_filter, trie) {

    return Plants_filter.sort((a, b) => {
        switch (trie) {
            case "Nom(A-Z)":
                return a.name.localeCompare(b.name) ;
                case "Nom(Z-A)":
                return b.name.localeCompare(a.name) ;
            case "Prix croissant":
                return a.price - b.price;
            case "Prix décroissant":
                return b.price - a.price;
            case "quantité croissant":
                return a.quantity - b.quantity;
            case "quantité décroissant":
                return b.quantity - a.quantity;

            default:
                return 0 ;
        }
    })
}


export function gererPlants(Plants) {
    const searsh = document.getElementById("searsh").value;
    const categorie = document.getElementById("filter-categorie").value;
    const trie = document.getElementById("trie").value;

    let Plants_filter = [...Plants];

    Plants_filter = rechercher(Plants_filter, searsh);
    Plants_filter = filterCategorie(Plants_filter, categorie);
    Plants_filter = triePlants(Plants_filter, trie);

    return Plants_filter ;

}