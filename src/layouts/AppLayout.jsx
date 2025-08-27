import { Outlet } from "react-router";
import Header from "../components/Header";

const AppLayout = () => {
  return (
    <main className="min-h-[100dvh] container  flex flex-col justify-between">
      <Header/>

      <div className="px-[3%] py-[8vh] items-center justify-center bg-yellow-20">
         <Outlet/>
      </div>

      <footer className="py-[3vh] w-full flex justify-center items-center bg-gray-800 text-white">
        made with 💌 by Kundan Tripathi
      </footer>
    </main>
  );
};

export default AppLayout;