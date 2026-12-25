 // Mapping Script
 
 import * as maptilersdk from "https://cdn.maptiler.com/maptiler-sdk-js/v5.0.0/maptiler-sdk.min.mjs";
    maptilersdk.config.apiKey = '3MYCVlKQD1imGvsJLf08';

    const map = new maptilersdk.Map({
        container: "map",
        style: "https://api.maptiler.com/maps/019f34d9-e79e-732f-aa71-42c1ad77b6c3/style.json?key=3MYCVlKQD1imGvsJLf08",
        center: [-90.1994, 38.6270],
        zoom: 3,
        minZoom: 2,
        maxPitch: 0,
        dragRotate: false,
        togglePitch: false,
        navigationControl: false,
        fullscreenControl: true,
        geolocateControl: false
    });

    map.addControl(
        new maptilersdk.NavigationControl({showCompass: false}),
        'top-right'
    );

    const languages = {
        endo: maptilersdk.Language.LOCAL,
        eng: maptilersdk.Language.ENGLISH,
        ara: maptilersdk.Language.ARABIC,
        zho: maptilersdk.Language.SIMPLIFIED_CHINESE,
        fra: maptilersdk.Language.FRENCH,
        rus: maptilersdk.Language.RUSSIAN,
        spa: maptilersdk.Language.SPANISH,
    }

    document
        .getElementById('language-select')
        .addEventListener('change', (event) => {
            const selectedLanguage = event.target.value;
            map.setLanguage(languages[selectedLanguage]);
        });

// Popup Script

const panels = document.querySelectorAll(".panel");

function removeActiveClasses() {
  panels.forEach((panel) => {
    panel.classList.remove("active");
  });
}

    map.dragRotate.disable();
    map.touchZoomRotate.disableRotation();

panels.forEach((panel) => {
  panel.addEventListener("click", () => {
    if (panel.classList.contains("active")) {
      removeActiveClasses();
    } else {
      removeActiveClasses();
      panel.classList.add("active");
    }
  });
});