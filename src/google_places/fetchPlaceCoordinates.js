import { API_KEY } from "../config/config";

async function fetchPlaceCoordinates(placeId) {
    const response = await fetch(
        `https://places.googleapis.com/v1/places/${placeId}`,
        {
            headers: {
                "X-Goog-Api-Key": API_KEY,
                "X-Goog-FieldMask": "location"
            }
        }
    );

    const data = await response.json();

    return {
        lat: data.location.latitude,
        lon: data.location.longitude,
    };
}

export default fetchPlaceCoordinates