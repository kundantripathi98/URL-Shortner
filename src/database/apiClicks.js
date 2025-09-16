import { UAParser } from "ua-parser-js";
import supabase from "./supabase";

export async function getClicksForUrls(urlIds) {
    const {data, error} = await supabase.from("clicks").select("*").in("url_id", urlIds);

    if(error){
        console.log(error.message);
        throw new Error("Unable to load Clicks");
    }

    return data;
}


const parser = new UAParser();

export const storeClicks = async ({id, originalUrl}) => {

    try {
        const res = parser.getResult();
        const device = res.type || "desktop";
        // const API_ENDPOINT = "https://api.ipdata.co/?";
        // const API_KEY = "ed2321c4ca39e8439952764bdbf462cc31c2629bf106b7292d111666";
        // // https://api.ipdata.co/?api-key=ed2321c4ca39e8439952764bdbf462cc31c2629bf106b7292d111666"

        // https://ip-api.com/json/
        // const response = await fetch(`${API_ENDPOINT}api-key=${API_KEY}`); 
        const response = await fetch("https://ipapi.co/json/"); 

        const {city, country_name: country} = await response.json();

        await supabase.from("clicks").insert({
            url_id: id,
            city: city,
            device: device,
            country: country,
        });

        window.location.href = originalUrl;

        // console.log(original_url, "getting the link here");
        

        // console.log("Redirecting to:", original_url);
        
    } catch (err) {
        console.log("Error recording click:", err);
        
    }
};


export const getClicksForUrl = async ({url_id}) => {
    const {data, error} = await supabase.from("clicks").select("*").eq("url_id",url_id);

     if(error){
        console.log(error.message);
        throw new Error("Unable to load Stats");
    }

    return data;
};