import Axios from 'axios'
const Api = Axios.create({
    baseURL: htmegaOptions.rootApiUrl,
    headers: {
        'content-type': 'application/json',
        'X-WP-Nonce': htmegaOptions.restNonce
    }
});
export default Api;