"use client"
import Image from 'next/image'
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";


const gsap_animation = () => {

    // useGSAP(()=>{
    //     gsap.from(
    //         ".ball",{               
    //             x:100,
    //             y:0,
    //             duration:1
                
               
    //         }
    //     )
    // })


    useGSAP(()=>{
        gsap.to(
            ".ball",{
                x:40,
                y:350,
                duration:4,
                

            }
        )
    })



  return (
    // <div className="box h-48 text-center w-48 bg-linear-to-tl from-pink-500 to-blue-500" >gsap_animation</div>

    <>
    <main className="h-lvh flex items-center justify-center bg-green-400 rounded-t-[500px]  rounded-b-[400px]" >


        <div className="tex rotate-180 text-6xl flex flex-col items-center justify-between font-serif h-96 w-68 text-center bg-amber-700 " >
            <div className="bat_pitch border-white flex items-center justify-around border-4 h-16 w-full relative" >
                
                <div className="border-2 border-white h-full" ></div>
                <div className="border-2 border-white h-full" ></div>
            
            </div>

            <div className="ball_pitch border-white flex items-center justify-around border-4 h-16 w-full relative" >
                 <div className="border-2 border-white h-full" ></div>
                <div className="border-2 border-white h-full" ></div>
            </div>
            
            <div className="ball absolute h-4 w-10 rounded-full">
                <Image width={100} height={100} src="https://i.ibb.co/fVDMH2H5/61-KHi41n-Pu-L-SR1500-1500-removebg-preview.png" alt="ball" unoptimized />
            </div>
            
            </div>
{/* 
        <div className="stump h-40 w-40 border-1 border-black rounded-full bg-amber-300">

        </div> */}
    </main>
    
    
    
    
    </>
    

    )
}

export default gsap_animation