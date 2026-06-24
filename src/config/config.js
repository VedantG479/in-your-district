const config = {
    appwriteUrl: String(import.meta.env.VITE_APPWRITE_URL), 
    appwriteProjectID: String(import.meta.env.VITE_APPWRITE_PROJECT_ID), 
    appwriteDatabaseID: String(import.meta.env.VITE_APPWRITE_DATABASE_ID), 
    appwriteUsersTableID: String(import.meta.env.VITE_APPWRITE_USERS_TABLE_ID), 
    appwriteOutingsTableID: String(import.meta.env.VITE_APPWRITE_OUTINGS_TABLE_ID), 
    appwriteFollowsTableID: String(import.meta.env.VITE_APPWRITE_FOLLOWS_TABLE_ID), 
    appwriteLikesTableID: String(import.meta.env.VITE_APPWRITE_LIKES_TABLE_ID)
}

export const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY
export const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
export const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

export default config