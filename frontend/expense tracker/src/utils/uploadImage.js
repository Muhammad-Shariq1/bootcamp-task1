import { API_PATHS } from "./apiPaths";
import axiosInstance from "./axiosinstance";

const uploadImage = async (imageFile) =>{
    const formData = new FormData();
    // append image file to form data

    formData.append('image',imageFile)
    
    const response = await axiosInstance.post(API_PATHS.IMAGES.UPLOAD_IMAGE, formData, {
        headers:{
            'Content-Type': 'multipart/form-data'
        },
    });

    return response.data;
};

export default uploadImage;






