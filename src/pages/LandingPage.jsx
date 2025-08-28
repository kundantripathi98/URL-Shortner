import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react";
import { useNavigate } from "react-router";

const LandingPage = () => {
  const [longUrl, setLongURl] = useState();
  const navigate = useNavigate(); 

  const handleShorten = (e) => {
      e.preventDefault();
      if(longUrl){
        navigate(`/auth?createNew=${longUrl}`);
      }
  }
  return (
    <div className="flex flex-col items-center">
      <h1 className="my-10 sm:my-15 text-3xl sm:text-6xl lg:text-7xl text-white text-center font-extrabold">
        The only URL shortner <br /> you'll ever need 👇 
      </h1>

      <form className="sm:h-14 flex flex-col items-center sm:flex-row w-full md:w-2/4 gap-2" onSubmit={handleShorten}>
        <Input type="url" placeholder="Enter your looooong URL" className="h-full flex-1 py-4 px-4" onChange={(e) => setLongURl(e.target.value)} value={longUrl}/>
        <Button className="h-full" type="submit" variant="destructive">Shorten the link</Button>
      </form>

      <img src="./banner.jpeg" alt="banner photo" className="w-full my-11 md:px-11"/>

      <Accordion type="multiple" collapsible="true" className="w-full md:px-11">
      <AccordionItem value="item-1">
        <AccordionTrigger className="cursor-pointer">How does the Trimrr URL shortner works?</AccordionTrigger>
        <AccordionContent>
          When you enter a long URL, our system generates a shorter version of that URL. This shortened URL redirects to the original long URL when accessed.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-2">
        <AccordionTrigger className="cursor-pointer">Do I need an account to use the app?</AccordionTrigger>
        <AccordionContent>
          Yes, Creating an account helps you to manage your URLs, view analytics, and customize your short URLs.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-3">
        <AccordionTrigger className="cursor-pointer">What analytics are available for my shortened URLs?</AccordionTrigger>
        <AccordionContent>
          You can view the number of clicks, geolocation data of the clicks and device types (mobile/desktop) for each of your shortened URLs.
        </AccordionContent>
      </AccordionItem>
      </Accordion>
    </div>
  );
};

export default LandingPage;