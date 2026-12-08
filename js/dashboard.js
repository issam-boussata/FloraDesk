export function statistique(plantes) {
    let plants = [...plantes]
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
    const pourcentage_top3_graphique = document.getElementById("pourcentage-top3-graphique");
    const pourcentage_top3 = document.getElementById("pourcentage-top3");
    let valeur_unités = plants.reduce((somme , plant) => Number(somme) + (Number(plant.quantity) * Number(plant.price)) , 0) ;
    totales_unité_value.textContent = valeur_unités + " DH" ;
    let value_top3 = plants.sort((a , b)=> b.price - a.price ) ;
    value_top3 = Number(value_top3[0].price) + Number(value_top3[1].price) + Number(value_top3[2].price)
    pourcentage_top3.textContent = value_top3 + " DH";      
    pourcentage_top3_graphique.className = ` bg-[#367A58] h-2 rounded-2xl w-[${(value_top3 * 100)/valeur_unités}%]`   


    // total en stock crétique 
    const totales_cretique = document.getElementById("totales-cretique") ;
    const pourcentage_cretique = document.getElementById("pourcentage-cretique") ;
    const pourcentage_cretique_graphique = document.getElementById("pourcentage-cretique-graphique") ;
    let plants_cretique = plants.filter(plant => plant.quantity <= 5);
    totales_cretique.textContent = plants_cretique.length + " plantes" ;
    pourcentage_cretique.textContent = (plants_cretique.length * 100 ) / plants.length + " %"
    pourcentage_cretique_graphique.className = `bg-[#ff0505] h-2 rounded-2xl w-[${(plants_cretique.length * 100 ) / plants.length}%]`
    

}