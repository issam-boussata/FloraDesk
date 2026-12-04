// obtenire latitude et longitude de la ville rechercher
async function getLocation(ville) {
    try {

        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=10&language=en&format=json`);

        if (!res.ok) {
            throw new Error("http error ");
        }

        return await res.json();

    } catch (error) {
        console.error(error);
        return false;
    }

}

// obtenir température de ville selon la localosation
async function getTempérature(location) {
    try {

        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,precipitation,rain,wind_speed_10m`);
        if (!res.ok) {
            throw new Error("http error ");
        }

        return await res.json();

    } catch (error) {
        console.error(error);
        return false;
    }

}
// Afficher la meteo de la ville 
function AfficherMeteo(meteo_donnés) {

    if (!meteo_donnés.temperature) {
        document.getElementById("afficher-meteo").setAttribute("hidden" , "");
        document.getElementById("chargement-meteo").setAttribute("hidden", "");
        document.getElementById("message-error-meteo").removeAttribute("hidden");
        
    } else { 
        
        const temperature_2m = document.getElementById("temperature_2m");
        const wind = document.getElementById("wind");
        const Precipitation = document.getElementById("Precipitation");
        const location = document.getElementById("location");
        const date = document.getElementById("date");
        const conseil = document.getElementById("conseil");
        const temperature_icon = document.getElementById("temperature-icon");
        
        
        document.getElementById("message-error-meteo").setAttribute("hidden","");
        document.getElementById("afficher-meteo").removeAttribute("hidden");
        document.getElementById("chargement-meteo").setAttribute("hidden", "");

        temperature_2m.textContent = meteo_donnés.temperature.current.temperature_2m + " " + meteo_donnés.temperature.current_units.temperature_2m;
        wind.textContent = meteo_donnés.temperature.current.wind_speed_10m + " " + meteo_donnés.temperature.current_units.wind_speed_10m;
        Precipitation.textContent = meteo_donnés.temperature.current.precipitation + " " + meteo_donnés.temperature.current_units.precipitation;
        location.textContent = meteo_donnés.ville
        date.textContent = new Date(meteo_donnés.temperature.current.time).toLocaleDateString("fr-FR", {
            weekday: "long",
            day: "2-digit",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        // afficher conseil
        temperature_icon.className = "fa-solid fa-cloud-sun fa-float text-[200px] text-[#F59E0B]";

        conseil.textContent = "Le temps est favorable : continuez l'entretien habituel. ";

        if (35 <= Number(meteo_donnés.temperature.current.temperature_2m)) {

            conseil.textContent = "Il fait très chaud : arrosez les plantes si nécessaire. ";
            temperature_icon.className = "fa-solid fa-sun fa-float text-[#ffd43b] text-9xl";

        } else if (Number(meteo_donnés.temperature.current.temperature_2m) <= 4) {

            conseil.textContent = "Il fait très froid : protégez les plantes. ";
            temperature_icon.className = "fa-regular fa-snowflake text-9xl";
        }

        if (5 <= Number(meteo_donnés.temperature.current.precipitation)) {
            conseil.textContent = "Il pleut beaucoup : réduisez l'arrosage.";
        }
        if (40 <= Number(meteo_donnés.temperature.current.wind_speed_10m)) {
            conseil.textContent = "Il y a beaucoup de vent : protégez les plantes fragiles. ";
        }
    }
}



// fonction init 
export async function ObtenirMeteo(ville = "Youssoufia") {

    const data = await getLocation(ville);

    if (data.results) {

        const location = { latitude: data.results[0].latitude, longitude: data.results[0].longitude };

        const temperature = await getTempérature(location);

        const meteo_donnés = {temperature : temperature , ville : (data.results[0].country + " / " + data.results[0].name) }

        AfficherMeteo(meteo_donnés);


    } 
}

