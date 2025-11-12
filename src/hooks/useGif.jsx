
import axios from 'axios';
import { useEffect, useState } from 'react'


const useGif = () => {
  const [gif, setGif] = useState("");
    const [loader,setLoader] = useState(false);
    // const key = "pyEBjsUTySH82McCpNAgzGlQVO54LlaG";
    


    const ApiData = async()=>{
        setLoader(true);
        const {data} = await axios.get( "https://api.giphy.com/v1/gifs/random?api_key=pyEBjsUTySH82McCpNAgzGlQVO54LlaG&tag=&rating=g" );
        // console.log(data.data.images.downsized.url);
        const imageUrl = data.data.images.downsized.url;
        setGif(imageUrl);
        setLoader(false);

        
  }

  useEffect(() => {
    ApiData();
    
  }, [])

  
  
  return (gif,loader,ApiData);
}

export default useGif