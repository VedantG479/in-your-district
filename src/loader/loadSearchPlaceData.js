import { API_KEY } from "../config/config"
import store from "../store/store"

async function loadSearchPlaceData(searchPlaceInput) {
    let state = store.getState()
    let { lat, lon } = state.location

    const resposnse = await fetch(
        "https://places.googleapis.com/v1/places:autocomplete",
        {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "X-Goog-Api-Key": API_KEY
            },

            body: JSON.stringify({
                input: searchPlaceInput,
                ...(lat && lon && {
                    locationBias: {
                        circle: {
                            center: {
                                latitude: lat,
                                longitude: lon,
                            },
                            radius: 10000,
                        },
                    }
                })
            })
        }
    )

    const data = await resposnse.json()
    return data.suggestions.slice(0, 5)
}

export default loadSearchPlaceData