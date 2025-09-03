import { Calendar } from "@/components/ui/calendar"
import { useState } from "react";

const Dashboard = () => {
    const [date, setDate] = useState(new Date());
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