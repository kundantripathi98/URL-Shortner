import { useNavigate, useParams } from "react-router";
import { UrlState } from "../Context";
import useFetch from "../hooks/useFetch";
import { deleteUrl, getUrl } from "../database/apiUrls";
import { getClicksForUrls } from "../database/apiClicks";
import { BarLoader } from "react-spinners";
import { useEffect } from "react";
import { LinkIcon } from "lucide-react";


const Link = () => {
  const {id} = useParams();
  const {user} = UrlState();
  const navigate = useNavigate();

  const {data: url, loading, fn, error} = useFetch(getUrl, {id, user_id: user?.id});

  const {loading: loadingStats, data: stats, fn: fnStats} = useFetch(getClicksForUrls, id);

  useEffect(()=>{
    fn();

    fnStats();
  }, []);

  if(error){
    navigate("/dashboard");
  }

  let link = "";
  if(url){
    link = url?.custom_url ? url?.custom_url : url?.short_url;
  }


  const {loading: loadingDelete, fn: fnDelete} = useFetch(deleteUrl, id);

  return (
    <>
      {(loading || loadingStats) && (
        <BarLoader className="mb-4" width={"100%"} color="#36d7b7"/>
      )}

      <div className="flex flex-col gap-8 sm:flex-row justify-between">
        <div className="flex flex-col items-start gap-8 rounded-lg sm:w-2/5">
          <span className="text-6xl font-extrabold hover:underline cursor-pointer">{url?.title}</span>

          <a href={`https://trimrr.in/${link}`} target="_blank" className="block">
            https://trimrr.in/{link}
          </a>

          <a href={`${url?.original_url}`} target="_blank" className="block text-3xl sm:text-4xl text-blue-400 font-bold hover:underline cursor-pointer">
            <LinkIcon className="p-1" />
            {`${url?.original_url}`}
          </a>

          <span>{new Date(url?.created_at).toLocaleString()}</span>
        </div>

        <div className="sm:w-3/5">

        </div>
      </div>
    </>
  );
};

export default Link;