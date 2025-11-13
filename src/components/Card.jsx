import React from 'react'
import { Bookmark } from 'lucide-react'
const card = (proops) => {
 
           
  return ( 
    
    <div className="parents">
     
        <div className="top">
          <img src={proops.logo}></img>
          <button> Save <Bookmark size={14} /></button>
        </div>
        <div className="main-center"><div className="center">
          <h3>{proops.companyName}<span>{proops.time}</span></h3>
          <h2>{proops.jobTitle}</h2>
         <div className="heading"><h4>{proops.tag1}</h4>
          <h4>{proops.tag2}</h4> </div></div> 
      </div>
      <div className="bottom">
        <div><p>{proops.payPerHour}</p>
          <span>{proops.city}</span></div>
        <button>apply now</button>

      </div>
    </div>
    
    
  )
}

export default card

