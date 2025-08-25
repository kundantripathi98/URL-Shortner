import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const LandingPage = () => {
  return (
    <div className="flex flex-col items-center">
      <h1 className="my-10 sm:my-15 text-3xl sm:text-6xl lg:text-7xl text-white text-center font-extrabold">
        The only URL shortner <br /> you'll ever need 👇 
      </h1>

      <form className="sm:h-14 flex flex-col items-center sm:flex-row w-full md:w-2/4 gap-2">
        <Input type="url" placeholder="Enter your looooong URL" className="h-full flex-1 py-4 px-4"/>
        <Button className="h-full" type="submit" variant="destructive">Shorten!</Button>
      </form>

      <img src="./banner.jpeg" alt="banner photo" className="w-full my-11 md:px-11"/>

      {/* <Accordion type="multiple" collapsible className="w-full md:px-11">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. It adheres to the WAI-ARIA design pattern.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-2">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. It adheres to the WAI-ARIA design pattern.
        </AccordionContent>
      </AccordionItem>


      <AccordionItem value="item-3">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. It adheres to the WAI-ARIA design pattern.
        </AccordionContent>
      </AccordionItem>
      </Accordion> */}
    </div>
  );
};

export default LandingPage;