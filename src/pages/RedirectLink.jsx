import { useParams } from "react-router";
import useFetch from "../hooks/useFetch";
import { getLongUrl } from "../database/apiUrls";
import { useEffect } from "react";
import { BarLoader } from "react-spinners";
import { UrlState } from "../Context";
import { storeClicks } from "../database/apiClicks";

const RedirectLink = () => {
  const {id} = useParams();
  // const {user} = UrlState()
  const {loading, data, fn: fnGetLongUrl} = useFetch(getLongUrl, id);

  const {loading: loadingStats, fn: fnStats} = useFetch(storeClicks, {
    id: data?.id,
    originalUrl: data?.original_url,
  });

  useEffect(()=>{
    fnGetLongUrl();
    console.log(data);
    
  }, []);

  useEffect(()=>{
    fnStats()
    if(!loading && data){
      fnStats();
    }
  }, [loading]);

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