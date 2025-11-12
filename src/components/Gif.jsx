import axios from 'axios';
import { useEffect, useState } from 'react';
import Spinner from '../Spinner';



const Gif = () => {
  const [gifName,setGifName] = useState();
  const [gif, setGif] = useState("");
  const [loader,setLoader] = useState(false);
    // const key = "pyEBjsUTySH82McCpNAgzGlQVO54LlaG";
    


    const ApiData = async(gifName)=>{
        setLoader(true);
        const {data} = await axios.get( `https://api.giphy.com/v1/gifs/random?api_key=pyEBjsUTySH82McCpNAgzGlQVO54LlaG&tag=${gifName}&rating=g`);
        // console.log(data.data.images.downsized.url);
        const imageUrl = data.data.images.downsized.url;
        setGif(imageUrl);
        setLoader(false);

        
  }

  useEffect(() => {
    ApiData();
    
  }, [])

   const handleChange = (e)=>{
      setGifName(e.target.value);
   }

  const handleClick = (gifName)=>{
    ApiData(gifName);
  }
  
  return (
    <div className='bg-green-600 w-full text-center p-2 rounded-md '>
        <h1 className='text-xl font-semibold '>Generate Gif</h1>
        {loader ? <Spinner/> : <img className='mx-auto' src={gif} alt="not found.."  />}
        <input type="text" value={gifName} onChange={handleChange} placeholder='Enter gif name...' className='p-3 mt-2 bg-transparent border border-white-200 rounded-md outline-none text-xl text-white '/>
         <button className='bg-white w-3/4 mx-auto rounded-md mt-3' onClick={()=>handleClick(gifName)}>Generate</button>
    </div>
  )
}

export default Gif