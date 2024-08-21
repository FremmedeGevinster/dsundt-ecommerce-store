import { createContext, useContext, useEffect } from "react";
import { getDownloadURL, getStorage, ref, uploadBytes, uploadString } from "firebase/storage";
import { UserContext } from "./AuthContext";

export const StorageContext = createContext();

export const StorageContextProvider = ({children}) => {

    const context = useContext(UserContext);
    const { user } = context;

    const storage = getStorage();

    const uploadFile = async (filePath, file) => {
        const storageRef = ref(storage, filePath);
        try {
            await uploadBytes(storageRef, file);
            console.log("File uploaded successfully");
        } catch (error) {
            console.error(error);
            console.log("File not uploaded, Error occurred");
        }
    }

    const downloadURL = async (filePath) => {
        try {
            return await getDownloadURL(ref(storage, filePath));
        } catch (error) {
            console.error(error)
            console.log("error in getting download url");
        }
    }

    return (
        <StorageContext.Provider value={{uploadFile, downloadURL}}>
            {children}
        </StorageContext.Provider>
    )
}