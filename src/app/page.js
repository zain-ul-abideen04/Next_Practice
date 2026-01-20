import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { IoIosSearch } from "react-icons/io";
import { PiSquaresFourLight } from "react-icons/pi";
import { AiOutlineSafety } from "react-icons/ai";
import { FaReact } from "react-icons/fa";
import { BsFan } from "react-icons/bs";
import { GiOilySpiral } from "react-icons/gi";
import { MdOutlineEnergySavingsLeaf } from "react-icons/md";
import { IoBus } from "react-icons/io5";
import Section from './components/section';
import { GoClock } from "react-icons/go";
import { IoLanguage } from "react-icons/io5";
import { LiaCertificateSolid } from "react-icons/lia";
import { TbBrandGoogleAnalytics } from "react-icons/tb";
import { FiBookOpen } from "react-icons/fi";
import { CgNotes } from "react-icons/cg";
import Featured from './components/featured';


function Page() {
  return (
    <div className='min-h-screen pt-[10] bg-no-repeat bg-cover w-full ' style={{backgroundImage: "url('/new2.jpg') "}}  >
      <div className='w-[95%] h-[70] ml-10 flex gap-1.5'>
        <div className='w-[25%] flex bg-white rounded-2xl'>
            <div className='ml-[10] pt-[5]'>
              <Image src={"/spider.png"}
            width={60}
            height={30}
            alt='spider'
            >
            </Image>
            </div>
            <div className=' text-3xl font-bold pt-[18] ml-[10]'>NEXT WORLD</div>
          </div>
        <div className='bg-white w-[55%] rounded-2xl '>
          <nav className='flex gap-10 font-bold pt-5 ml-8 '>
            <Link href={"/"}><h1>VR LIBRARY</h1></Link>
            <Link href={"/"}><h1>ANALYTICS</h1></Link>
            <Link href={"/"}><h1>CUSTOM VR</h1></Link>
            <Link href={"/"}><h1>PRICING</h1></Link>
            <Link href={"/"}><h1>SUPPORT</h1></Link>
            <Link href={"/"}><h1>LEARN MORE</h1></Link>
          </nav>
        </div>
        <div className='bg-white w-[20%] rounded-2xl pt-2 flex'>
          <Link href={"/"} className='bg-orange-400 w-40 h-13 rounded-2xl ml-2 font-bold pt-3.5 pl-3' >CONTACT SALES</Link>
          <Link href={"/"} className='bg-orange-400 w-25 h-13 rounded-2xl ml-2 border-2 font-bold pt-3.5 pl-5'>LOG IN</Link>
        </div>
      </div>
      <h1 className='font-bold text-4xl pt-10 ml-15 '>VR Training Library</h1>
      <div className='w-[40%] pt-2'>
      <p className='ml-15'>VR Training Library is a modern learning platform that uses Virtual Reality to provide immersive and interactive training experiences.It helps users learn skills in a safe, realistic, and engaging environment, improving understanding and performance through hands-on virtual practice.</p>
      </div>
      <div className='bg-white min-h-screen w-[98%] ml-3 mt-10 rounded-2xl border border-gray-300'>
        <div className='bg-white flex h-15 rounded-2xl'>
          <div className='bg-white w-[30%] font-bold rounded-2xl'>
            <h1 className='text-3xl pt-3 ml-8 rounded-3xl mt-4'>Explore Library</h1>
          </div>
          <div className='bg-white w-[70%] rounded-2xl flex gap-5'>
            <div className='bg-gray-100 w-[400] h-13 mt-4 rounded-2xl ml-103 flex'>
              <p className='text-2xl mt-3 ml-5'><IoIosSearch /></p>
              <input type='text' placeholder='Search'
              className='ml-5 h-[30] mt-2.5'
              />
            </div>
            <div className='bg-white w-[200] h-13 border-2 rounded-2xl mt-4'>
              <h1 className=' text-2xl pt-2 ml-5 '>Request Demo</h1>
            </div>
          </div>
        </div>
        <div className='mt-10 flex'>
          <div className='bg-white w-[20%] h-[600]'>
            <div className='ml-15 pt-5 '>CATERORIES</div>
            <div className='ml-20 mt-3 h-10 hover:bg-orange-500 w-[150] pl-5 flex items-center  rounded-2xl'>
              <PiSquaresFourLight className='text-2xl mr-2'/>
              MAIN
            </div>
            <div className='ml-20 mt-3 h-10 hover:bg-orange-500 w-[150] pl-5 flex items-center  rounded-2xl'>
              <AiOutlineSafety className='text-2xl mr-2'/>
              SAFETY</div>
            <div className='ml-20 mt-3 h-10 hover:bg-orange-500 w-[170] pl-5 flex items-center  rounded-2xl'>
              <FaReact className='text-2xl mr-2'/>
              SOFT SKILL</div>
            <div className='ml-15 pt-5 '>INDUSTRIES</div>
            <div className='ml-20 mt-3 h-10 hover:bg-orange-500 w-[150] pl-5 flex items-center  rounded-2xl'>
              <BsFan className='text-2xl mr-2'/>
              MINNING</div>
            <div className='ml-20 mt-3 h-10 hover:bg-orange-500 w-[150] pl-5 flex items-center  rounded-2xl'>
              <GiOilySpiral className='text-2xl mr-2'/>
              OIL & GAS</div>
            <div className='ml-20 mt-3 h-10 hover:bg-orange-500 w-[150] pl-5 flex items-center  rounded-2xl'>
              <MdOutlineEnergySavingsLeaf className='text-2xl mr-2'/>
              ENERGY</div>
            <div className='ml-20 mt-3 h-12 hover:bg-orange-500 w-[200] pl-5 flex items-center  rounded-2xl'>
              <IoBus className='text-3xl mr-2'/>
              HEAVY MACHINARY</div>
          </div>
          <div className=' w-[80%]'>
            <div className='w-[1185] h-[400] relative'>
              <Image alt='' src={"/pic1.png"}
              fill
              className='rounded-3xl'
              />
              <h1 className='absolute font-bold  pt-5 text-3xl pl-10 text-white'>
                New Lessons
              </h1>
              <div className='text-4xl font-bold text-white absolute mt-40 ml-10 w-[30%]'>
                Experience high-risk situation
              </div>
              <div className='absolute w-[35%] text-white/90 ml-10 mt-60'>
                <p className=''>
                  Based on research into reading in virtual reality (VR) and the implementation of VR in library settings, the experience of interacting with text in a VR library combines enhanced. 
                </p>
              </div>
              <button className='absolute bg-white h-10 ml-10 mt-85 w-30 rounded-2xl'>
                Contact Sales
              </button>
            </div>
            <div className=' h-[270] flex'>
              <div className=' w-[40%] mt-5'>
                <h1 className='text-2xl font-bold mt-5 '>VR Training Methodology</h1>
                <p className='ml-10 mt-2'>VR training methodology me virtual reality ka use karke learners ko realistic, interactive aur safe environment me skill practice karai jati hai. Ye traditional training se zyada engaging aur effective sabit hoti hai.</p>
              </div>
              <div className=' w-[60%] '>
                <div className='flex flex-wrap gap-4 ml-15 mt-10'>
                  <Section title="15-20 Mins" icons={<GoClock />}/>
                  <Section title="13 Languages" icons={<IoLanguage />}/>
                  <Section title="Training Certificate" icons={<LiaCertificateSolid />}/>
                  <Section title="Analytics" icons={<TbBrandGoogleAnalytics />}/>
                  <Section title="Learning Outcomes" icons={<FiBookOpen />}/>
                  <Section title="International Standards" icons={<CgNotes />}/>
                </div>
              </div>
            </div>
            <div className='bg-gray-300 h-[2] my-4 w-full'></div>
            <div className='text-2xl font-bold '>
              Featured Modules
            </div>
            <div className=' flex flex-wrap gap-3 pl-3'>
              <Featured title={"Acting With Empathy"} about={"It means putting oneself in someone else's shoes, acting with compassion."} image={"/pic2.jpg"}/>
              <Featured title={"Acting With Empathy"} about={"It means putting oneself in someone else's shoes, acting with compassion."} image={"/pic3.jpg"}/>
              <Featured title={"Acting With Empathy"} about={"It means putting oneself in someone else's shoes, acting with compassion."} image={"/pic4.jpg"}/>
              <Featured title={"Acting With Empathy"} about={"It means putting oneself in someone else's shoes, acting with compassion."} image={"/pic5.jpg"}/>
              <Featured title={"Acting With Empathy"} about={"It means putting oneself in someone else's shoes, acting with compassion."} image={"pic6.jfif"}/>
              <Featured title={"Acting With Empathy"} about={"It means putting oneself in someone else's shoes, acting with compassion."} image={"pic7.jfif"}/>
              <Featured title={"Acting With Empathy"} about={"It means putting oneself in someone else's shoes, acting with compassion."} image={"pic8.png"}/>
              <Featured title={"Acting With Empathy"} about={"It means putting oneself in someone else's shoes, acting with compassion."} image={"pic9.jfif"}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page