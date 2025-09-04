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
import { FilterIcon } from "lucide-react";
import Error from "../components/Error";
import useFetch from "../hooks/useFetch";
import { getUrls } from "../database/apiUrls";
import { getClicksForUrls } from "../database/apiClicks";

const Dashboard = () => {
  const {user} = UrlState();
  const [searchQuery, setSearchQuery] = useState("");

  const {loading, error, data: urls, fn: fnUrls} = useFetch(getUrls, user?.id);

  const {loading: loadingCLicks, data: clicks, fn: fnClicks} = useFetch(getClicksForUrls, urls?.map((url) => url.id));

  useEffect(()=>{
    console.log(user?.id);
    
     fnUrls();
  }, []);

  useEffect(()=>{
    if(urls?.length) fnClicks();
  }, [urls?.length]);

  // const filteredUrls = urls.filter((url)=>{
  //   url.title.toLowerCase().includes(searchQuery.toLowerCase())
  // });

  return (
    <div className="flex flex-col gap-8">
      {loadingCLicks || loading && <BarLoader width={"100%"} color="#36d7b7"/>}

      <div className="grid grid-cols-2 gap-4">
        <Card className="">
            <CardHeader>
              <CardTitle>Links Created</CardTitle>
            </CardHeader>
            
            <CardContent>
              <p>0</p>
            </CardContent>
        </Card>

        <Card className="">
              <CardHeader>
                <CardTitle>Total Clicks</CardTitle>
              </CardHeader>
              
              <CardContent>
                <p>0</p>
              </CardContent>
        </Card>
      </div>

      <div className="flex justify-between">
        <h1 className="text-4xl font-extrabold">My Links</h1>
        <Button>Create Link</Button>
      </div>

      <div className="relative">
        <Input type="text" placeholder="Filter links....." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}/>
        <FilterIcon className="absolute top-2 right-3 scale-[0.8]"/>
        {error && <Error message={error?.message}/>}
      </div>
    </div>
  );
};

export default Dashboard;