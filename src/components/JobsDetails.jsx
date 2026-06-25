import React from 'react'
import { useLoaderData } from 'react-router-dom'

const JobsDetails = () => {
  
  const jobsDetails = useLoaderData();

  return (
    <div>
        <p className='max-w-200 mb-1 mt-4'><b>Job Title: </b>{jobsDetails.title}</p>
        <p className='max-w-200 mb-1'><b>Location: </b>{jobsDetails.location}</p>
        <p className='max-w-200 mb-1'><b>Description: </b>{jobsDetails.description}</p>
        <p className='max-w-200 mb-1'><b>Salary: </b>{jobsDetails.salary}</p>
        <button className='bg-gray-700 text-white p-2.5 rounded-md'>Apply Now</button>
    </div>
  )
}

export default JobsDetails

export const jobsDetailsLoader = async ({params}) => {
    const {id} = params;
    const res = await fetch("http://localhost:4000/jobs/" + id)
    if (!res.ok) {
        throw Error('Could not found job details');
    }
    return res.json();
}