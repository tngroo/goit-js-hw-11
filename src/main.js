import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
import axios from "axios";
import SimpleLightbox from "simplelightbox";
import "simplelightbox/dist/simple-lightbox.min.css";


import getImagesByQuery from "./js/pixabay-api.js"
import { createGallery, clearGallery, showLoader, hideLoader } from "./js/render-functions.js"



const form = document.querySelector(".form");
const input = document.querySelector('input[type="text"]');



form.addEventListener("submit", handleSearch)

// getImagesByQuery()
//     .then(data => {
//         console.log(data);
//     })
//     .catch (error => {
//             console.log(error);
//     })

function handleSearch(event) {
    event.preventDefault();

    const inputImage = input.value.trim().toLowerCase();
    getImagesByQuery(inputImage)
        .then(images => {
            
            const same = images.filter(
            img =>img.name.toLowerCase().includes(inputImage)
            )
            console.log(same);
            if (same.length > 0) {
                showLoader();
                createGallery(same);
                const lightbox = new SimpleLightbox(".gallery-link", {
                  captionsData: "alt",
                  captionDelay: 250,
                  captionPosition: "bottom" ,
                });
                
                lightbox.refresh();
            } else {
                iziToast.error({
                    title: "Error",
                    message: `Sorry, there are no images matching your search query. Please try again!`
                });
            }
        })
    
    .catch(error => console.log(error))
        .finally(() => hideLoader())
    clearGallery();
}

