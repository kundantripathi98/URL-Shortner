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

const Login = () => {
  return (
    <div>
          <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Login to your account</CardTitle>

              <CardDescription>
                If you already have one.
              </CardDescription>

              <CardAction>
                <Button variant="link">Sign Up</Button>
              </CardAction>
            </CardHeader>
            
            <CardContent className="space-y-2">
              <form>
                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          name="email"
                          type="email"
                          placeholder="abc@example.com"
                          required
                        />
                  </div>

                  <div className="grid gap-2">
                    <div className="flex items-center">
                      <Label htmlFor="password">Password</Label>
                      <a
                        href="#"
                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                      >
                        Forgot your password?
                      </a>
                    </div>
                    <Input name="password" type="password" placeholder="ABC@123" required />
                  </div>
                </div>
              </form>
            </CardContent>
            
            <CardFooter className="flex-col gap-2">
                  <Button type="submit" className="w-full">
                    {false ? <BeatLoader size={10} color="#2326f2"/> : "Login"}
                  </Button>
                  <Button variant="outline" className="w-full">
                    Login with Google
                  </Button>
            </CardFooter>
          </Card>
    </div>
  );
};

export default Login;