export function statistique(plants) {
    // total reference
    const totales = document.getElementById("totale");
    const pourcentage_totale_graphique = document.getElementById("pourcentage-totale-graphique");
    const pourcentage_totale = document.getElementById("pourcentage-totale");
    
    let reference = plants.filter(plant => plant.quantity > 0);
    totales.textContent = reference.length;
    pourcentage_totale.textContent = ((reference.length * 100 )/plants.length).toFixed(2) + " %" ;
    pourcentage_totale_graphique.className = ` w-[${(reference.length * 100 )/plants.length}%]  bg-[#367A58] h-3 rounded-2xl ` 
    
    
    
    // unités en stocks
    const unités_span = document.getElementById("unités");
    const moyenne_unités = document.getElementById("moyenne-unités");
    
    let unités = plants.reduce((somme , plant) => Number(somme) + Number(plant.quantity) , 0) ;
    unités_span.textContent = unités + " unités";
    moyenne_unités.textContent = (unités / plants.length).toFixed(2) ;
    
    
    // Valeur totale du stock (DH)
    
    const totales_unité_value = document.getElementById("totales-unité-value");
    let valeur_unités = plants.reduce((somme , plant) => Number(somme) + (Number(plant.quantity) * Number(plant.price)) , 0) ;
    totales_unité_value.textContent = valeur_unités + " DH" ;

    

}