import { Calendar } from "@/components/ui/calendar"
import { useEffect, useState } from "react";
import { UrlState } from "../Context";
import { useNavigate } from "react-router";

const Dashboard = () => {
    const [date, setDate] = useState(new Date());
    const navigate = useNavigate();
    const {isAuthenticated} = UrlState();

  //   useEffect(()=>{
  //     if(!isAuthenticated){
  //       navigate(`/auth`);
  //     }
  // }, [isAuthenticated]);

  return (
    <div className="flex justify-center items-center">

        {/* <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="rounded-md border shadow-sm"
      captionLayout="dropdown"
    /> */}
    hello
    </div>
  );
};

export default Dashboard;