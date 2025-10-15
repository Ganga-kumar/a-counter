
import React, { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';



function Counter() {
    const [counter,setCounter]=useState(0);
    
    // Auto-increment every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prevCounter) => prevCounter + 1);
    }, 1000); // 1000ms = 1 second

    // Cleanup function (runs when component unmounts)
    return () => clearInterval(interval);
  }, []);

    function Increment(){
        setCounter(counter+1)
    }
    function Decrement(){
        if(counter!=0){
        setCounter(counter-1)
        }
       
    }
    function Reset(){
        setCounter(0)
    }

  return (
    <div>
<div className='container border' style={{ marginTop: '200px' }}>
                <div className='text-center'>
                    <h1 className='text-danger'>Counter Application</h1>
                    <h1 className='fw-bolder'>{counter}</h1>

                </div>
                <div className="text-center p-4">
                    
                    <Button variant="warning " className='m-2' onClick={Reset}>Reset</Button>
                    
                </div>
            </div>
    </div>
  )
}

export default Counter