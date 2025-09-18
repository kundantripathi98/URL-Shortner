import { useNavigate, useParams } from "react-router";
import { UrlState } from "../Context";
import useFetch from "../hooks/useFetch";
import { deleteUrl, getUrl } from "../database/apiUrls";
import { getClicksForUrls } from "../database/apiClicks";
import { BarLoader } from "react-spinners";
import { useEffect } from "react";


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


  const {loading: loadingDelete, fn: fnDelete} = useFetch(deleteUrl, id);

  return (
    <>
      {(loading || loadingStats) && (
        <BarLoader className="mb-4" width={"100%"} color="#36d7b7"/>
      )}

      <div className="">
        <div>
          <span>{url?.title}</span>
        </div>

        <div></div>
      </div>
    </>
  );
};

export default Link;