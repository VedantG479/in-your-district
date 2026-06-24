import { Cloudinary } from "@cloudinary/url-gen/index";
import { CLOUDINARY_CLOUD_NAME, CLOUDINARY_UPLOAD_PRESET } from "../config/config";

class CloudinaryService {
    cloudName
    uploadPreset
    uploadUrl

    constructor() {
        this.cloudName = CLOUDINARY_CLOUD_NAME
        this.uploadPreset = CLOUDINARY_UPLOAD_PRESET
        this.uploadUrl =`https://api.cloudinary.com/v1_1/${this.cloudName}/image/upload`;
    }

    async uploadImage(file) {
        try {
            const formData = new FormData();

            formData.append("file", file);
            formData.append("upload_preset", this.uploadPreset);

            const response = await fetch(this.uploadUrl, {
                method: "POST",
                body: formData,
            });

            if(!response.ok) throw new Error("Image upload failed");

            const data = await response.json();

            return {
                url: data.secure_url,
                publicId: data.public_id
            }
        }
        catch (error) {
            console.error(error);
            throw error;
        }
    }

    async uploadImages(files) {
        return Promise.all(
            files.map((file) => this.uploadImage(file))
        );
    }
}

const cloudinaryService = new CloudinaryService();

export default cloudinaryService;