import supabase from "./supabase";

export async function getClicksForUrls(urlIds) {
    const {data, error} = await supabase.from("clicks").select("*").in("url_id", urlIds);
        console.log(data, "getClicksForUrls function succefully initiated");


    if(error){
        console.log(error.message);
        throw new Error("Unable to load Clicks");
    }

    return data;
}
