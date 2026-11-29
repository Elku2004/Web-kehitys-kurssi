"use strict";

const button = document.getElementById('searchbutton')
button.addEventListener('click', fetchShowData)
const dokumentti = document.getElementById('results')
async function fetchShowData() {
    const show = document.getElementById('showname').value
    try {    
        let response = await fetch(`https://api.tvmaze.com/search/shows?q=${show}`)
        if (!response.ok) {
            throw new Error("HTTP-virhe! Tilakoodi: " + response.status)
        }
        const data = await response.json();
        console.log("Haettu data:", data);
        visualizeData(data);
        return data;
    } catch(error) {
        console.error("Virhe datan haussa:", error);
    }

}

function visualizeData(data) {
    dokumentti.innerHTML = ''
    data.forEach(e => {
        let series = e.show
        let article = document.createElement('article')
        let nimi = document.createElement('h2')
        nimi.textContent = series.name
        article.appendChild(nimi)
        let linkki = document.createElement('div')
        linkki.innerHTML = `<a href=${series.url} target=_blank>${series.url}<a>`
        article.appendChild(linkki)
        let kuva = document.createElement('div')
        kuva.innerHTML = `<img src=${series.image.medium} alt='${series.name}'>`
        article.appendChild(kuva)
        let tiivistelmä = document.createElement('div')
        tiivistelmä.innerHTML = `<div>${series.summary}</div>`
        article.appendChild(tiivistelmä)
        dokumentti.appendChild(article)
        return;  
    });

}

/*        </div>
        Vaaditut tiedot: nimi, linkki lisätietoihin (url), keskikokoinen kuva (medium) ja tiivistelmä (summary).
Näytä nimi <h2>-elementissä.
Näytä linkki <a>-elementissä. Lisää linkkiin myös attribuutti target="_blank", jotta linkki avautuu uuteen välilehteen.
Näytä keskikokoinen kuva elementillä <img src="" alt="">. Aseta keskikokoisen kuvan osoite src-attribuuttiin ja name-ominaisuuden arvo alt-attribuuttiin.
Joillakin TV-sarjoilla ei ole kuvaa. Silloin image-ominaisuuden arvo on null, ja medium-ominaisuuden lukeminen aiheuttaa virheen. Voit korjata virheen käyttämällä image-ominaisuuden perässä ?.-operaattoria. Esimerkki: tvShow.show.image?.medium;. Tätä kutsutaan nimellä valinnainen ketjutus (optional chaining).
Näytä tiivistelmä <div>-elementissä (ei <p>-elementissä). Tiivistelmä on nimittäin jo valmiiksi <p>-elementin sisällä, eikä HTML-koodi ole validia, jos <p>-elementti on toisen <p>-elementin sisällä.
Kokoa kunkin sarjan elementit omaan <article>-elementtiinsä ja lisää <article>-elementit HTML-dokumenttiin.
Lisää HTML-dokumenttiin <div id="results">-elementti, johon lisäät <article>-elementit.
Tyhjennä vanhat tulokset komennolla innerHTML = '' ennen kuin lisäät uudet tulokset. */