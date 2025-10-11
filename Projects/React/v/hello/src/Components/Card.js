import React from 'react'
import { FaRegFileLines } from "react-icons/fa6";
import { FaFileDownload } from "react-icons/fa";
import { MdClose } from "react-icons/md";
import {motion} from "framer-motion"

function Card({data,reference}) {
  return (
        <motion.div drag dragConstraints={reference} className='relative w-60 h-72 rounded-[50px] bg-zinc-900/90 text-white px-8 py-10 overflow-hidden'>
            <FaRegFileLines />
            <p className='text-sm leading-tight mt-5 font-semibold'>{data.desc}</p>
            <div className='footer absolute bottom-0  w-full  left-0'>
                <div className='flex items-center justify-between py-3 px-8 mb-5'>
                    <h5>{data.fileSize}</h5>
                    <span className='w-5 h-5 bg-zinc-200 rounded-full flex items-center justify-center'>
                    {data.close ? <MdClose size="1em" color='#000' /> : <FaFileDownload size="1em" color='#000' /> }
                    
                    </span>
                </div>
                {
                    data.tag.isOpen ? (
                        <div className={`tag w-full flex items-center justify-center py-4 ${data.tag.tagColor === "blue" ? "bg-blue-600" : "bg-green-600"}`}>
                    <h5 className='text-white font-semibold'>{data.tag.tagTitle}</h5>
                </div>
                    ) : null
                }
                
            </div>
        </motion.div>
    
  )
}

export default Card