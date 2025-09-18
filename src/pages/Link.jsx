import { useNavigate, useParams } from "react-router";
import { UrlState } from "../Context";
import useFetch from "../hooks/useFetch";
import { deleteUrl, getUrl } from "../database/apiUrls";
import { getClicksForUrls } from "../database/apiClicks";
import { BarLoader, BeatLoader } from "react-spinners";
import { useEffect, useState } from "react";
import { Copy, Download, LinkIcon, Trash } from "lucide-react";
import { Button } from "@/components/ui/button"


const Link = () => {
  const {id} = useParams();
  const {user} = UrlState();
  const navigate = useNavigate();
  const [isCopied, setIsCopied] = useState(false);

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

  const handleCopy = ()=>{
    setIsCopied(true);
    navigator.clipboard.writeText(`https://trimmr.in/${url?.short_url}`);

    setTimeout(() => setIsCopied(false), 2000);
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

          <a href={`https://trimrr.in/${link}`} target="_blank" className="block text-3xl sm:text-4xl text-blue-400 font-bold hover:underline cursor-pointer">
            https://trimrr.in/{link}
          </a>

          <a href={`${url?.original_url}`} target="_blank" className="flex items-center gap-1 text-3xl sm:text-4xl text-blue-400 font-bold hover:underline cursor-pointer">
            <LinkIcon className="p-1 " />
            {`${url?.original_url}`}
          </a>

          <span className="flex items-end font-extralight text-sm">{new Date(url?.created_at).toLocaleString()}</span>

           <div className="flex gap-2">
            <div className="relative">
              <button variant="ghost" onClick={handleCopy}>
                <Copy/>
              </button>
              {isCopied && (
                <p className="absolute whitespace-nowrap mt-2 bg-black text-white text-xs px-2 py-1 rounded-md shadow-md">
                  link copied
                </p>
              )}
            </div>

            <Button variant="ghost" >
                <Download/>
            </Button>

            <Button variant="ghost" onClick={() => fnDelete()}>
              {loadingDelete ? <BeatLoader size={5} color="white"/> : <Trash/>}
            </Button>
          </div>
        </div>
      </div>

        <div className="sm:w-3/5">

        </div>
    </>
  );
};

export default Link;