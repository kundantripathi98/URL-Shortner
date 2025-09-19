import { BarLoader } from "react-spinners";
import { UrlState } from "../Context";
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useEffect, useState } from "react";
import { Filter } from "lucide-react";
import Error from "../components/Error";
import useFetch from "../hooks/useFetch";
import { getUrls } from "../database/apiUrls";
import { getClicksForUrls } from "../database/apiClicks";
import LinkCard from "../components/LinkCard";
import CreateLink from "../components/CreateLink";

const Dashboard = () => {
  const {user} = UrlState();
  const [searchQuery, setSearchQuery] = useState("");

  const {loading, error, data: urls, fn: fnUrls} = useFetch(getUrls, user?.id);

  const {loading: loadingCLicks, data: clicks, fn: fnClicks} = useFetch(getClicksForUrls, urls?.map((url) => url.id));

  useEffect(()=>{
    fnUrls()
  }, []);

  useEffect(()=>{
    if(urls?.length) fnClicks();
    // console.log(clicks);
    
  }, [urls?.length]);

  const filteredUrls = urls?.filter((url)=>(
    url.title.toLowerCase().includes(searchQuery.toLowerCase())
  ));
  

  return (
    <div className="flex flex-col gap-8">
      {(loadingCLicks || loading) && <BarLoader width={"100%"} color="#36d7b7"/>}

      <div className="grid grid-cols-2 gap-4">
        <Card className="">
            <CardHeader>
              <CardTitle>Links Created</CardTitle>
            </CardHeader>
            
            <CardContent>
              <p>{urls?.length}</p>
            </CardContent>
        </Card>

        <Card className="">
              <CardHeader>
                <CardTitle>Total Clicks</CardTitle>
              </CardHeader>
              
              <CardContent>
                <p>{clicks?.length}</p>
              </CardContent>
        </Card>
      </div>

      <div className="flex justify-between">
        <h1 className="text-4xl font-extrabold">My Links</h1>
        {/* <Button>Create Link</Button> */}
        <CreateLink/>
      </div>

      <div className="relative flex flex-col gap-7">
        <Input type="text" placeholder="Filter links....." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}/>
        <Filter className="absolute top-2 right-3 scale-[0.8]"/>
        {error && <Error message={error?.message}/>}

        {(filteredUrls || []).map((url, id) => {
          return <LinkCard key={id} url={url} fetchUrls={fnUrls}/>
        })}
      </div>
    </div>
  );
};

export default Dashboard;