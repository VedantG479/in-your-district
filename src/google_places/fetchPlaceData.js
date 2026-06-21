import { API_KEY } from "../config/config";

async function fetchPlaceData(placeId) {
    try {
        const response = await fetch(
            `https://places.googleapis.com/v1/places/${placeId}`,
            {
                headers: {
                    "Content-Type": "application/json",
                    "X-Goog-Api-Key": API_KEY,
                    "X-Goog-FieldMask":
                        [
                            "id",
                            "displayName",
                            "formattedAddress",
                            "location",
                            "rating",
                            "userRatingCount",
                            "photos"
                        ].join(",")
                }
            }
        );

        const data = await response.json();

        return {
            placeId: data.id,
            name: data.displayName?.text,
            address: data.formattedAddress,
            lat: data.location?.latitude,
            lon: data.location?.longitude,
            rating: data.rating,
            userRatingCount: data.userRatingCount,
            photos: data.photos || []
        };
    }
    catch (error) {
        console.error(error);
        return null;
    }
}

export default fetchPlaceData;