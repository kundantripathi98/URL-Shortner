import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import {BeatLoader} from "react-spinners"
import Error from "./Error"
import { useEffect, useState } from "react"
import { signUp } from "../database/apiAuth"

import * as Yup from "yup";
import useFetch from "../hooks/useFetch"
import { useNavigate, useOutletContext, useSearchParams } from "react-router"
import { UrlState } from "../Context"

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    profile_pic: null
  });

  const [errors, setErrors] = useState([]);

  const navigate = useNavigate();
  const [searchParam] = useSearchParams();

  const longLink = searchParam.get("createNew");

  const handleChangeInput = (e) => {
    const {name, value, files} = e.target;
    setFormData(prev => ({
      ...prev,
      [name] : files ? files[0] : value,
    }))
  };


  const {data, loading, error, fn: fnSignUp} = useFetch(signUp, formData);
  const {fetchUser} = UrlState();

  useEffect(()=>{
    // console.log(longLink);
    if(error === null && data){
      navigate(`/dashboard?${longLink ? `createNew=${longLink}` : ""}`);
      fetchUser();
    }

  }, [error, loading])

  const handleSignUp = async () => {
    setErrors([]);

    try{
      const schema = Yup.object().shape({
        name: Yup.string().required("Name is required"),
        email: Yup.string().email("Invalid Email").required("Email is required"),
        password: Yup.string().min(6, "Password must be at least of 6 characters").required("Password is required"),
        profile_pic: Yup.mixed().required("Profile picture is required"),
      });

      await schema.validate(formData, {abortEarly: false});

      await fnSignUp();

    } catch (e) {
        const newError = {};

        e?.inner?.forEach(err => {
          newError[err.path] = err.message
        });

        setErrors(newError);
    }
    // login(formData);
  };


  return (
    <div>
          <Card className="w-[300px] sm:w-[400px] max-w-sm">
            <CardHeader>
              <CardTitle>SignUp your new account</CardTitle>

              <CardDescription>
                Create a new account if you haven't already!!
              </CardDescription>
              {error && <Error message={error.message}/>}
            </CardHeader>
            
            <CardContent className="space-y-2">
              <form>
                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                          name="name"
                          type="text"
                          value={formData.name}
                          placeholder="John Doe"
                          onChange={handleChangeInput}
                          required
                        />
                        {errors.name && <Error message={errors.name}/>}
                  </div>

                  <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          name="email"
                          type="email"
                          value={formData.email}
                          placeholder="abc@example.com"
                          onChange={handleChangeInput}
                          required
                        />
                        {errors.email && <Error message={errors.email}/>}
                  </div>

                  <div className="grid gap-2">
                    <div className="flex items-center">
                      <Label htmlFor="password">Password</Label>
                      {/* <a
                        href="#"
                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                      >
                        Forgot your password?
                      </a> */}
                    </div>
                    <Input name="password" type="password" placeholder="ABC@123" value={formData.password}
                     onChange={handleChangeInput} required />
                    {errors.password && <Error message={errors.password}/>}
                  </div>
                  
                  <div className="grid gap-2">
                    <Input name="profile_pic" type="file" accept="image/*" value={formData.password}
                     onChange={handleChangeInput} required />
                    {errors.profile_pic && <Error message={errors.profile_pic}/>}
                  </div>
                </div>
              </form>
            </CardContent>
            
            <CardFooter className="flex-col gap-2">
                  <Button type="submit" className="w-full" onClick={handleSignUp}>
                    {loading ? <BeatLoader size={10} color="#2326f2"/> : "Create new account"}
                  </Button>
                  {/* <Button variant="outline" className="w-full">
                    Login with Google
                  </Button> */}
            </CardFooter>
          </Card>
    </div>
  );
};

export default Signup;