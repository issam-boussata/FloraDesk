// stocker plantes en localStorage
export function getPlants_local() {
    const plants = localStorage.getItem("plants");
    return JSON.parse(plants);
}

export function setPlants_local(plants) {
    localStorage.setItem("plants", JSON.stringify(plants));
}


// une ville pour meteto
export function getVille_local() {
    const ville = localStorage.getItem("ville");
    return JSON.parse(ville);
}

export function setville_local(ville) {
    localStorage.setItem("ville", JSON.stringify(ville));
}

