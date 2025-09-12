import { useNavigate, useSearchParams } from "react-router";
import { UrlState } from "../Context";

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import {Card} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Error from "./Error";
import { useState } from "react";
import * as Yup from "yup";

const CreateLink = () => {
    const {user} = UrlState();
    const navigate  = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const longLink = searchParams.get("createNew");

    const [errors, setErrors] = useState({});
    const [formValues, setFormValues] = useState({
        title: "",
        longUrl: longLink ? longLink : "",
        customUrl : "",
    });

    const schema = Yup.object().shape({
        title: Yup.string().required("Title is required"),
        longUrl: Yup.string().url("Must be a valid Url").required("Long Url is required"),
        customUrl: Yup.string()
    });

    const handleChange = (e) => {
      setFormValues({
        ...formValues,
        [e.target.id]: [e.target.value]
      });
    };

  return (
    <Dialog defaultOpen={longLink} onOpenChange={(res)=> {if(!res) setSearchParams({})}}>
      <form>
        <DialogTrigger asChild>
          <Button variant="destructive">Create New Link</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-bold text-2xl">Create New</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4">
              <Input id="title" placeholder="Short Link's Title" defaultValue={longLink ? longLink : null} value={formValues.title} />
              <Error message={"some error"}/>

              <Input id="longUrl" placeholder="Enter your Loooong URL" value={formValues.longUrl}/>
              <Error message={"some error"}/>

              <div className="flex items-center gap-2">
                <Card className="p-2">trimrr.in</Card>/
                <Input id="customUrl" placeholder="Custom link (Optional)" value={formValues.customUrl}/>
              </div>
              <Error message={"some error"}/>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancle</Button>
            </DialogClose>
            <Button type="submit">Create</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
};

export default CreateLink;