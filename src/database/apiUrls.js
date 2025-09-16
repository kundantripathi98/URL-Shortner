import { UAParser } from "ua-parser-js";
import supabase, { supabaseUrl } from "./supabase";

export async function getUrls(user_id) {
    const {data, error} = await supabase.from("urls").select("*").eq("user_id", user_id);
    
    if(error){
        console.log(error.message);
        throw new Error("Unable to load URLs");
    }

    return data;
}


export async function deleteUrl(id) {
    const {data, error} = await supabase.from("urls").delete("*").eq("id", id);
    
    if(error){
        console.log(error.message);
        throw new Error("Unable to delete URL");
    }

    return data;
}

export async function createUrl({title, longUrl, customUrl, user_id}, qr_code) {
    const shortUrl = Math.random().toString(36).substring(2,8);
    
    const fileName = `qr-${shortUrl}`;

    const {error: storageError} = await supabase.storage
    .from("Qr-Code")
    .upload(fileName, qr_code);
    
    if(storageError) throw new Error(storageError.message);
    
    const qr = `${supabaseUrl}/storage/v1/object/public/Qr-Code/${fileName}`
    
    const {data, error} = await supabase
        .from("urls")
        .insert([
            {
            title,
            user_id,
            original_url: longUrl,
            short_url: shortUrl,
            custom_url: customUrl || null,
            qr_code: qr
            },
        ])
        .select();

    if(error){
        console.log(error.message);
        throw new Error("Error creating the short URL");
    }

    return data;
}


export async function getLongUrl(id) {
    const {data, error} = await supabase.from("urls").select("id, original_url").or(`short_url.eq.${id}, custom_url.eq.${id}`).single();
    
    if(error){
        console.log(error.message);
        throw new Error("Unable to fetch URL");
    }

    return data;
}

const parser = new UAParser();

export const storeClicks = async ({id, original_url}) => {

    try {
        const res = parser.getResult();
        // const device = res.type || "desktop";
        // // const API_ENDPOINT = "https://api.ipdata.co/?";
        // // const API_KEY = "ed2321c4ca39e8439952764bdbf462cc31c2629bf106b7292d111666";
        // // https://api.ipdata.co/?api-key=ed2321c4ca39e8439952764bdbf462cc31c2629bf106b7292d111666"

        // // https://ip-api.com/json/
        // // const response = await fetch(`${API_ENDPOINT}api-key=${API_KEY}`); 
        // const response = await fetch("https://ipapi/json"); 

        // const {city, country_name: country} = await response.json();

        // await supabase.from("clicks").insert({
        //     url_id: id,
        //     city,
        //     device,
        //     country
        // });

        //window.location.href = original_link;

        // console.log(original_url, "getting the link here");
        

        // console.log("Redirecting to:", original_url);
        
    } catch (err) {
        console.log("Error recording click:", err);
        
    }
};