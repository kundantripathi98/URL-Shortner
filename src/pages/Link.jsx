import { useParams } from "react-router";
import { UrlState } from "../Context";
import useFetch from "../hooks/useFetch";
import { deleteUrl, getUrl } from "../database/apiUrls";
import { getClicksForUrls } from "../database/apiClicks";
import { BarLoader } from "react-spinners";


const Link = () => {
  const {id} = useParams();
  const {user} = UrlState();

  const {data: url, loading, fn, error} = useFetch(getUrl, {id, user_id: user?.id});

  const {loading: loadingStats, data: stats, fn: fnStats} = useFetch(getClicksForUrls, id);


  const {loading: loadingDelete, fn: fnDelete} = useFetch(deleteUrl, id);

  return (
    <>
      {(loading || loadingStats) && (
        <BarLoader className="mb-4" width={"100%"} color="#36d7b7"/>
      )}
    </>
  );
};

export default Link;