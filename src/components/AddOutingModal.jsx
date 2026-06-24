import { useState } from "react";
import cloudinaryService from "../cloudinary/cloudinary";
import outingDB from "../appwrite/outingDB";
import { useSelector } from "react-redux";

export default function AddOutingModal({place, setShowCreateOuting}) {
    const [images, setImages] = useState([]);
    const [previewUrls, setPreviewUrls] = useState([]);
    const [uploading, setUploading] = useState(false);
    const {isAuthenticated, userId} = useSelector(state => state.auth)

    const handleImageChange = (e) => {
        const selectedFiles = Array.from(e.target.files);
        setImages(selectedFiles);
        const previews = selectedFiles.map((file) =>
            URL.createObjectURL(file)
        );
        setPreviewUrls(previews);
    };

    const handleSubmit = async () => {
        try {
            setUploading(true);
            let uploadedImages = await cloudinaryService.uploadImages(images);
            uploadedImages = uploadedImages.map(uploadedImage => uploadedImage.url)
            let coordinates = [
                place.lat,
                place.lon
            ]
            await outingDB.addOuting(coordinates, userId, uploadedImages)
            setShowCreateOuting(false);
        } 
        catch(error) {
            console.error(error);
        } 
        finally {
            setUploading(false);
        }
    };

    return (
        <>
            <div
                className="absolute inset-0 z-40 rounded-[28px] bg-black/60 backdrop-blur-[2px]"
                onClick={() => setShowCreateOuting(false)}/>

            <div
                onClick={(e) => e.stopPropagation()}
                className=" absolute bottom-0 left-0 z-50 w-full rounded-t-[28px] border-t border-white/10 bg-[#101216] p-5 shadow-[0_-20px_50px_rgba(0,0,0,0.45)] animate-slideUp">
                
                <div className="mb-5 flex justify-center">
                    <div className="h-1.5 w-14 rounded-full bg-white/15" />
                </div>

                <label className="mb-4 flex h-28 w-full cursor-pointer items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] text-sm text-white/60 transition hover:bg-white/[0.04]">
                    + Add Images
                    <input type="file" name="images" accept="image/*" multiple className="hidden" onChange={handleImageChange}/>
                </label>

                {previewUrls.length > 0 && (
                    <div className="mb-4 flex gap-2 overflow-x-auto">
                        {previewUrls.map((url, index) => (
                            <img
                                key={index}
                                src={url}
                                alt=""
                                className="h-24 w-24 rounded-xl object-cover"
                            />
                        ))}
                    </div>
                )}

                <button className="h-12 w-full rounded-2xl bg-[#D9916B] text-sm font-medium text-white transition hover:opacity-90" 
                onClick={handleSubmit}
                disabled={uploading}>
                    {uploading ? "Uploading..." : "Post Outing"}
                </button>
            </div>
        </>
    )
}