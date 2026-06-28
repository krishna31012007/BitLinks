import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <main>
      <section className="grid grid-cols-2 h-[50vh] text-black">
        <div className=" flex flex-col justify-center items-center gap-4">
          <p className="text-3xl font-extrabold">This is the best URL shortener in the market</p>
          <p className="px-36">We are the most straightfoward URL Shortener in the world. Most of the url shorteners will track you or ask you to give your details for login. We understand your needs and hence we have created this URL shortener</p>
          <div className='flex gap-3'>
                <Link href="/Shorten"><button className='border-1 border-green-300 px-4 py-1 rounded-2xl bg-green-800 hover:px-3 hover:font-bold text-white hover:bg-green-700'>Try Now</button></Link>
                <Link href="https://github.com/krishna31012007"><button className='border-1 border-green-300 px-4 py-1 rounded-2xl bg-green-800 hover:px-3 hover:font-bold text-white hover:bg-green-700'>Github</button></Link>
            </div>

        </div>
        <div className=" relative">
          <Image className="mix-blend-darken" src={"/vector.jpg"} fill={true} alt="Group"></Image>
        </div>
      </section>
    </main>
  );
}
