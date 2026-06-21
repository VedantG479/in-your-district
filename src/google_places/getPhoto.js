import { API_KEY } from "../config/config";

export default function getPhoto(photoName) {
    return `https://places.googleapis.com/v1/${photoName}/media?maxHeightPx=800&key=${API_KEY}`;
}