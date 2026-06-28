"use client" /* cause we use hooks */
import React from 'react'
import { useState } from 'react';
import Link from 'next/link';

const Shorten = () => {
  const [url, seturl] = useState(""); /* for url form */
  const [shorturl, setshorturl] = useState(""); /* for shorturl form */
  const [generated, setgenerated] = useState(""); /* generated shorturl */
  
  const generate = () => {

    /* this code is generated from the postman post request */
    const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");

const raw = JSON.stringify({
  "url": url,  /* change the url */
  "shorturl": shorturl /* change the shorturl */
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("/api/generate", requestOptions)
  .then((response) => response.json())
  .then((result) => {
     if (result.success) { /* THIS WILL CHECH WHEATHER THE SHORTURL exist or not if not exist then we can make the shorturl website link which is my setgenrated wala part */
        setgenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`);
        seturl(""); /* after the url generated my url input because blank  */
        setshorturl(""); /* same with shorturl input */
    } else {
        setgenerated(""); // Hide generated link
    }

    alert(result.message); /* this is the msg that will show wheather the shorturl is available or not */
  })
  .catch((error) => console.error(error));
  }
  
  return (
    <div className='mx-auto w-[40vw] h-[60vh] bg-[rgb(202,244,200)] p-4 m-4 px-10'>
      <h1 className='font-bold text-2xl text-center'>Generate Your Short URL</h1>
      <div className='flex flex-col gap-2 m-4 my-20'>
        {/* we dont use handlechange function beacuse for this we need to make different handlechange function cause we dont have a form we have 2 seperate inputs */}
        <input className='bg-white px-4 py-1 outline-green-500' value={url} onChange={(e)=>{seturl(e.target.value)}} type="url" placeholder='Enter Your URL' />
        <input className='bg-white px-4 py-1 outline-green-500' value={shorturl} onChange={(e)=>{setshorturl(e.target.value)}} type="text" placeholder='Enter Your preferred Shorten URL'/>
        <button onClick={()=>generate()} className='border-1 border-green-300 px-4 py-1 rounded-2xl bg-green-800 hover:px-3 hover:font-bold text-white hover:bg-green-700'>Generate</button>
      </div>

       {generated && <div className='flex flex-col'> <span className='font bold'> Your code</span>
      <code>
       <Link href={generated}>{generated}</Link>
      </code>
      </div>
    }
    </div>

   
  )
}

export default Shorten
