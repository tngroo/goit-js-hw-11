import axios from "axios";


const API = "56848306-65d97f1df0ff327414a7d8037"

function getImagesByQuery(query) {
    return axios(`https://pixabay.com/api/`, {
        params: {
            key: API,
            q: query,
            image_type: "photo",
        orientation: "horizontal",
        safesearch: true,
        }
    })
    .then(response => (response.data.hits))
        .catch(error => { throw error });
    
}

export default getImagesByQuery