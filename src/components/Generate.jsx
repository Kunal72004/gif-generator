import axios from 'axios';
import { useEffect, useState } from 'react';
import Spinner from '../Spinner';


// GET https://api.giphy.com/v1/gifs/random?api_key=YOUR_API_KEY&tag=&rating=g
const Generate = () => {
    const [gif, setGif] = useState("");
    const [loader,setLoader] = useState(false);
    // const key = "pyEBjsUTySH82McCpNAgzGlQVO54LlaG";
    


    const ApiData = async()=>{
        setLoader(true);
        const {data} = await axios.get("https://api.giphy.com/v1/gifs/random?api_key=pyEBjsUTySH82McCpNAgzGlQVO54LlaG&tag=&rating=g");
        // console.log(data.data.images.downsized.url);
        const imageUrl = data.data.images.downsized.url;
        setGif(imageUrl);
        setLoader(false);

        
  }

  useEffect(() => {
    ApiData();
    
  }, [])

 

  const handleClick = ()=>{
    ApiData();
  }
  
  return (
    <div className='bg-green-600 w-full text-center p-2 rounded-md '>
        <h1 className='text-xl font-semibold '>Generate Gif</h1>
        {loader ? <Spinner/> : <img className='mx-auto' src={gif} alt="not found.."  />} 
        <button className='bg-white w-3/4 mx-auto rounded-md mt-3' onClick={handleClick}>Generate</button>
    </div>
  )
}

export default Generate