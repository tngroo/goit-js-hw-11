import axios from "axios";
export default getImagesByQuery

const API = "56848306-65d97f1df0ff327414a7d8037"

function getImagesByQuery(query) {
    return axios(`https://pixabay.com/api/`, {
        params: {
            key: API,
            q: query,
        }
    })
    .then(response => (response.data.hits))
    .catch(error => (error));
    
}

