import React from 'react'



import Card from './components/Card';

const App = () => {

const jobOpenings = [
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_Reference_icon.svg",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Software Engineer - Frontend",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "₹2,500 per hour",
    location: "Mumbai"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",
    companyName: "Meta",
    datePosted: "5 days ago",
    post: "Product Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "₹3,200 per hour",
    location: "Delhi"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    companyName: "Amazon",
    datePosted: "1 week ago",
    post: "Cloud Architect",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "₹2,800 per hour",
    location: "Chandigarh"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    companyName: "Apple",
    datePosted: "10 days ago",
    post: "iOS Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "₹1,800 per hour",
    location: "Mohali"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    companyName: "Netflix",
    datePosted: "3 weeks ago",
    post: "Data Scientist",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "₹4,000 per hour",
    location: "Mumbai"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Cybersecurity Analyst",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "₹2,200 per hour",
    location: "Delhi"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    companyName: "Google",
    datePosted: "1 month ago",
    post: "UX Researcher",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "₹2,500 per hour",
    location: "Mohali"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.svg",
    companyName: "Amazon",
    datePosted: "2 weeks ago",
    post: "Warehouse Manager",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "₹950 per hour",
    location: "Chandigarh"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/en/0/04/Facebook_f_logo_%282021%29.svg",
    companyName: "Meta",
    datePosted: "6 hours ago",
    post: "AI Ethics Researcher",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "₹5,000 per hour",
    location: "Mumbai"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
    companyName: "Microsoft",
    datePosted: "8 weeks ago",
    post: "DevOps Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "₹2,100 per hour",
    location: "Delhi"
  }
];
console.log(jobOpenings)
  return (
   <>
   <div className="parent">
    {jobOpenings.map(function(elem){
      return(<Card company = {elem.companyName} post={elem.post} date = {elem.datePosted} timing = {elem.tag1}  level={elem.tag2} sal={elem.pay} loc = {elem.location} logo = {elem.brandlogo}/>);
    })}
   </div>
   

   
     

   
   </>
  )
}

export default App