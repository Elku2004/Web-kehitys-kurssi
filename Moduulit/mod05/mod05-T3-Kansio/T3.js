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