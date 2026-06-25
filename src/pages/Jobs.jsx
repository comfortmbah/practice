import React from 'react'
import { Link, useLoaderData } from 'react-router-dom'

const Jobs = () => {

  const jobsData = useLoaderData();  
  return (
    <div className='py-10 px-0 w-full flex justify-between gap-5'>
        {jobsData.map((job) => {
            return <div className='bg-gray-700 text-sm flex-1 p-3 rounded-xl text-left'>
              <Link to={job.id.toString()} key={job.id}>
                <h4>{job.title}</h4>
                <p>{job.location}</p>
              </Link>
            </div>
        })}
    </div>
  )
}

export default Jobs


export const jobsLoader = async () => {
    const res = await fetch("http://localhost:4000/jobs");
    if (!res.ok) {
      throw Error('could not found job lists');
    }
    return res.json();
} 