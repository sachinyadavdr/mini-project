import React from 'react'
import Card from "./components/Card.JSX";
const App = () => {
  const jobVacancies = [
  {
    logo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    jobTitle: "Software Engineer",
    time: "5 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    payPerHour: "$120/hour",
    city: "Mumbai, India"
  },
  {
    logo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    jobTitle: "Frontend Developer",
    time: "2 days ago",
    tag1: "Part Time",
    tag2: "Junior Level",
    payPerHour: "$80/hour",
    city: "Bangalore, India"
  },
  {
    logo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    jobTitle: "Cloud Architect",
    time: "1 month ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    payPerHour: "$110/hour",
    city: "Hyderabad, India"
  },
  {
    logo: "https://blog.logomaster.ai/hs-fs/hubfs/ibm-logo-2.jpg?width=672&height=448&name=ibm-logo-2.jpg",
    companyName: "IBM",
    jobTitle: "Data Analyst",
    time: "3 weeks ago",
    tag1: "Contract",
    tag2: "Junior Level",
    payPerHour: "$95/hour",
    city: "Pune, India"
  },
  {
    logo: "https://blog.adobe.com/en/publish/2020/05/28/media_1d87bf78b1ce19defbef0c7858b4df696215a4048.png?width=750&format=png&optimize=medium",
    companyName: "Adobe",
    jobTitle: "UI/UX Designer",
    time: "4 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    payPerHour: "$130/hour",
    city: "Delhi, India"
  },
  {
    logo: "https://logo.clearbit.com/infosys.com",
    companyName: "Infosys",
    jobTitle: "Web Developer Intern",
    time: "6 hours ago",
    tag1: "Internship",
    tag2: "Junior Level",
    payPerHour: "$25/hour",
    city: "Chennai, India"
  },
  {
    logo: "https://logo.clearbit.com/tcs.com",
    companyName: "TCS",
    jobTitle: "Backend Developer",
    time: "1 week ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    payPerHour: "$70/hour",
    city: "Kolkata, India"
  },
  {
    logo: "https://logo.clearbit.com/accenture.com",
    companyName: "Accenture",
    jobTitle: "Project Manager",
    time: "9 days ago",
    tag1: "Remote",
    tag2: "Senior Level",
    payPerHour: "$100/hour",
    city: "Noida, India"
  },
  {
    logo: "https://logo.clearbit.com/wipro.com",
    companyName: "Wipro",
    jobTitle: "Technical Support Engineer",
    time: "2 weeks ago",
    tag1: "Part Time",
    tag2: "Junior Level",
    payPerHour: "$65/hour",
    city: "Ahmedabad, India"
  },
  {
    logo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    jobTitle: "DevOps Engineer",
    time: "3 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    payPerHour: "$150/hour",
    city: "Mumbai, India"
  },
  {
    logo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    jobTitle: "iOS Developer",
    time: "8 hours ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    payPerHour: "$140/hour",
    city: "Pune, India"
  },
  {
    logo: "https://logo.clearbit.com/intel.com",
    companyName: "Intel",
    jobTitle: "Embedded Systems Engineer",
    time: "10 days ago",
    tag1: "Part Time",
    tag2: "Junior Level",
    payPerHour: "$85/hour",
    city: "Chandigarh, India"
  },
  {
    logo: "https://logo.clearbit.com/zoho.com",
    companyName: "Zoho",
    jobTitle: "Frontend Intern",
    time: "1 day ago",
    tag1: "Internship",
    tag2: "Junior Level",
    payPerHour: "$30/hour",
    city: "Chennai, India"
  },
  {
    logo: "https://logo.clearbit.com/samsung.com",
    companyName: "Samsung",
    jobTitle: "Product Designer",
    time: "12 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    payPerHour: "$115/hour",
    city: "Gurgaon, India"
  },
  {
    logo: "https://logo.clearbit.com/paypal.com",
    companyName: "PayPal",
    jobTitle: "Security Engineer",
    time: "5 hours ago",
    tag1: "Remote",
    tag2: "Senior Level",
    payPerHour: "$125/hour",
    city: "Remote, India"
  }
];

 
  return (
    <div className="main">
      {jobVacancies.map(function(elem,ind){
        console.log(elem,ind)
        return <Card  logo={elem.logo} companyName={elem.companyName} jobTitle={elem.jobTitle} time={elem.time} tag1={elem.tag1} tag2={elem.tag2} payPerHour={elem.payPerHour} city={elem.city}/>
      })}

    </div>
  )
 }
  


export default App
