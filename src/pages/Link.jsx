import { useParams } from "react-router-dom";
import { UrlState } from "../Context";
import useFetch from "../hooks/useFetch";


const Link = () => {
  const {id} = useParams();
  const {user} = UrlState();

  const {data: url, loading, fn, error} = useFetch()
  return (
    <div>
      link
    </div>
  );
};

export default Link;