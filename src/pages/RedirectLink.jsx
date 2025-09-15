import { useParams } from "react-router";
import useFetch from "../hooks/useFetch";
import { getLongUrl, storeClicks } from "../database/apiUrls";
import { useEffect } from "react";
import { BarLoader } from "react-spinners";
import { UrlState } from "../Context";

const RedirectLink = () => {
  const {id} = useParams();
  const {user} = UrlState()
  const {loading, data, fn: fnGetLongUrl} = useFetch(getLongUrl, id);

  const {loading: loadingStats, fn: fnStats} = useFetch(storeClicks, {
    id: data?.id,
    orignal_url: data?.orignal_url,
  });

  useEffect(()=>{
    fnGetLongUrl();

    console.log(user, "data logged");
    
  }, []);

  useEffect(()=>{
    // if(!loading && data) fnStats();
    // if(!loading && data){
    //   fnStats()
    // }else{
    //   console.log("nothing logged");
      
    // };
  }, []);

  if(loading || loadingStats){
    return <>
      <BarLoader width={"100%"} color="#36d7b7"/>
      <br />
      Redirecting....
    </>
  }

  return null;
};

export default RedirectLink;