export function getPlants_local() {
    const plants = localStorage.getItem("plants");
    return JSON.parse(plants);
}

export function setPlants_local(plants) {
    localStorage.setItem("plants", JSON.stringify(plants));
}




