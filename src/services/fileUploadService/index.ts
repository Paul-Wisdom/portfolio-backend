import { UploadApiOptions } from "cloudinary";
import cloudinary from "./config"
import streamifier from 'streamifier';

const fileUpload = ({ fileBuffer, publicId, resource_type }: { fileBuffer: Buffer, publicId: string, resource_type: 'image' | 'raw' }): Promise<{ url: string, publicId: string }> => {
    return new Promise((resolve, reject) => {

        let uploadOptions: UploadApiOptions  = {
            folder: "portfolio",
            public_id: publicId,
            resource_type: resource_type,
            type: 'upload',
            access_mode: 'public'
        }

        if (resource_type === 'raw') uploadOptions.format = "pdf";

        const uploadStream = cloudinary.uploader.upload_stream(uploadOptions, (error, result) => {
            if (error) {
                return reject(error)
            }
            resolve({
                url: result!.secure_url,
                publicId: result!.public_id
            })
        })
        streamifier.createReadStream(fileBuffer).pipe(uploadStream)
    })

}

export default fileUpload