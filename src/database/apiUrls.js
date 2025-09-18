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

export async function getUrl({id, user_id}) {
  const {data, error} = await supabase
    .from("urls")
    .select("*")
    .eq("id", id)
    .eq("user_id", user_id)
    .single();

  if (error) {
    console.error(error);
    throw new Error("Short Url not found");
  }

  return data;
}