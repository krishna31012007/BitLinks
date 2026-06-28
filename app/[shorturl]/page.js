/* this page is my dynamci routing */

import { redirect } from "next/navigation"; /* import redirect from next navigation */ /* why not router because it is for client components */
import clientPromise from "@/lib/mongodb"; /* connect database */

export default async function Page({ params }) {
  const { shorturl } = await params; /* dynamic name */

  const client = await clientPromise;
  const db = client.db("bitlinks");
  const collection = db.collection("url");

  const doc = await collection.findOne({ shorturl }); /* check if the shorturl exist */

  if (doc) { /* if exist then redirect the use to that part */
    redirect(doc.url); /* this redirect the user to that shortname */
  }

  redirect(process.env.NEXT_PUBLIC_HOST); /* else redirect to localhost */

  return <div>My Post: {shorturl}</div>;
}