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
import { useEffect, useRef, useState } from "react";
import * as Yup from "yup";
import QRCode from "react-qrcode-logo";
import useFetch from "../hooks/useFetch";
import { createUrl } from "../database/apiUrls";
import { BeatLoader } from "react-spinners";


const CreateLink = () => {
    const {user} = UrlState();
    const navigate  = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const longLink = searchParams.get("createNew");
    const qrRef = useRef(null);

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
        [e.target.id]: e.target.value
      });
    };

    
    const {loading, error, data, fn: fnCreateUrl} = useFetch(createUrl, {...formValues, user_id: user?.id});

    useEffect(()=>{
      if(error === null && data){
        navigate(`/link/${data[0].id}`)
      }
    }, [error, data]);

    const createNewLink = async () => {
      setErrors([]);

      try{
        await schema.validate(formValues, {abortEarly: false});
        const canvas = qrRef.current.canvasRef.current;
        const blob = await new Promise((resolve) => canvas.toBlob(resolve));
        console.log(blob);
        

        await fnCreateUrl(blob);

      } catch (e) {
          const newError = {};

          e?.inner?.forEach(err => {
            newError[err.path] = err.message
          });

          setErrors(newError);
      }
    }

  return (
    <Dialog defaultOpen={longLink} onOpenChange={(res)=> {if (!res) setSearchParams({})}}>
      <form>
        <DialogTrigger asChild>
          <Button variant="destructive">Create New Link</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-bold text-2xl">Create New</DialogTitle>
          </DialogHeader>

          {formValues?.longUrl && <QRCode value={String(formValues.longUrl)} size={200} ref={qrRef}/>}

          <div className="grid gap-4">
              <Input id="title" placeholder="Short Link's Title" defaultValue={longLink ? longLink : null} value={formValues.title} onChange={handleChange}/>
               {errors.title && <Error message={errors.title}/>}

              <Input id="longUrl" placeholder="Enter your Loooong URL" value={formValues.longUrl} onChange={handleChange}/>
               {errors.longUrl && <Error message={errors.longUrl}/>}

              <div className="flex items-center gap-2">
                <Card className="p-2">trimrr.in</Card>/
                <Input id="customUrl" placeholder="Custom link (Optional)" value={formValues.customUrl} onChange={handleChange}/>
              </div>
               {error && <Error message={error.message}/>}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              
              <Button disabled={loading} variant="outline">Cancle</Button>
            </DialogClose>
            <Button onClick={createNewLink} variant="destructive">{loading ? <BeatLoader size={10} color="white"/> : "Create"}</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
};

export default CreateLink;