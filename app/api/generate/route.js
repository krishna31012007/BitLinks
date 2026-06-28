import clientPromise from "@/lib/mongodb" /* connect to mongodb */

export async function POST(request) {

    const body = await request.json(); /* this is the post request we made using postman and use its javacode in shortner generate function that generate this post req */
   const client = await clientPromise; /* create a client */
    const db  = client.db("bitlinks"); /* create a bitlinks database */
    const collection = db.collection("url"); /* create a collection in it */

    // check if the short url exist
    const doc = await collection.findOne({shorturl: body.shorturl}); /* check the post req shorturl exist in the databsee or not */
    if(doc){ /* if exist */
        return Response.json({success:false , error: true , message: "ShortUrl already exist"})
    }

 /* else */
    const result = await collection.insertOne({ /* create new shorturl */
        url: body.url, 
        shorturl: body.shorturl
    })
    return Response.json({success: true , error:false , message: "finished"})
}