"use strict";

const button = document.getElementById('searchbutton')
button.addEventListener('click', fetchShowData)

async function fetchShowData() {
    const show = document.getElementById('showname').value
    try {    
        let response = await fetch(`https://api.tvmaze.com/search/shows?q=${show}`)
        if (!response.ok) {
            throw new Error("HTTP-virhe! Tilakoodi: " + response.status)
        }
        const data = await response.json();
        console.log("Haettu data:", data);
        return data;
    } catch(error) {
        console.error("Virhe datan haussa:", error);
    }

}