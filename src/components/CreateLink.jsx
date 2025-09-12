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

const CreateLink = () => {
    const {user} = UrlState();
    const navigate  = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const longLink = searchParams.get("createNew");

    const [errors, setErrors] = useState({});
    const [formValues, setFormValues] = useState({
        title: "",
        longUrl: longUrl ? longUrl : "",
        customUrl : "",
    })

  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant="destructive">Create New Link</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-bold text-2xl">Create New</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4">
              <Input id="title" placeholder="Short Link's Title" defaultValue={longLink ? longLink : null} />
              <Error message={"some error"}/>

              <Input id="username-1" placeholder="Enter your Loooong URL" />
              <Error message={"some error"}/>

              <div className="flex items-center gap-2">
                <Card className="p-2">trimrr.in</Card>/
                <Input id="username-1" placeholder="Custom link (Optional)"/>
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