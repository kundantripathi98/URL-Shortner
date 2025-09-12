import { Link } from "react-router";
import { Button } from "@/components/ui/button"
import { Copy, Download, Trash } from "lucide-react";
import { useState } from "react";
import useFetch from "../hooks/useFetch";
import { deleteUrl } from "../database/apiUrls";
import { BeatLoader } from "react-spinners";

  const LinkCard = ({url, fetchUrls}) => {
  const [isCopied, setIsCopied] = useState(false);

  const downloadImage = async () => {
    try {
      const response = await fetch(url?.qr_code);
      const blob = await response.blob();

      const objectUrl = URL.createObjectURL(blob);

      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = url?.title || "qr-code.png";

      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);

      URL.revokeObjectURL(objectUrl); // cleanup
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  const {loading: loadingDelete, fn: fnDelete} = useFetch(deleteUrl, url?.id);

  const handleCopy = ()=>{
    setIsCopied(true);
    navigator.clipboard.writeText(`https://trimmr.in/${url?.short_url}`);

    setTimeout(() => setIsCopied(false), 2000);
  }
    
  return (
    <div className="flex flex-col md:flex-row gap-5 border p-4 bg-gray-900 rounded-lg">
      <img src={url?.qr_code} className="h-32 object-contain ring ring-blue-500 self-start" alt="qr code" />
      <Link to={`/link/${url?.id}`} className="flex flex-col flex-1">
        <span className="text-3xl font-extrabold hover:underline cursor-pointer">{url?.title}</span>
        <span className="text-3xl text-blue-400 font-extrabold hover:underline cursor-pointer">https://trimmr.in/{url?.custom_url ? url?.custom_url : url?.short_url}</span>
        <span className="flex items-center gap-1 hover:underline cursor-pointer">{url?.original_url}</span>
         <span className="flex items-end font-extralight text-sm flex-1">{new Date(url?.created_at).toLocaleString()}</span>
      </Link>

      <div className="flex gap-2">
        <div className="relative">
          <Button variant="ghost" onClick={handleCopy}>
            <Copy/>
        </Button>
        {isCopied && (
          <p className="absolute whitespace-nowrap mt-2 bg-black text-white text-xs px-2 py-1 rounded-md shadow-md">
            link copied
          </p>
        )}
        </div>

        <Button variant="ghost" onClick={downloadImage}>
            <Download/>
        </Button>

        <Button variant="ghost" onClick={() => fnDelete().then(()=> fetchUrls())}>
           {loadingDelete ? <BeatLoader size={5} color="white"/> : <Trash/>}
        </Button>
      </div>
    </div>
  );
};

export default LinkCard;