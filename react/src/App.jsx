import { useState } from 'react'

function App()
{
  const[name,setname]=usestate("");
  const[email,setemail]=useState("");
  const[editindex,seteditindex]=usestate("");

  const qoute_generator=(e)=>
    {
    e.preventdefault();
    const handlesubmit
    {

      if(name.trim==null)
      {
        return;
        const updateindex=editindex;
        seteditindex("");
      }
      else
      {
        setname("");

      }
    } 
    const handleedit
    {
      setname("seteditindex");
    }
    const handledelete
    {
      const filter=filter.(e=> editindex);

    }
  } ;
  return
  {
    <div style={{textAlign:"center",marginTop:"50px"}}
    
 
  }

    
  }

  
}
        
    
 

export default App
