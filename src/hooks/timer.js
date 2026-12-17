import { useState, useEffect } from 'react';


export function timer(starterSeconds = 0){
    const [seconds,setSeconds] = useState(starterSeconds);
    const [isActv,setIsActv] = useState(false)

    useEffect(() => {
            setSeconds(starterSeconds);
        }, [starterSeconds]);


    useEffect(() => {
        let interval = null;
        

        if(isActv && seconds > 0){
            interval = setInterval(() => {
                setSeconds((prevSec) => prevSec-1)
            },1000);
        }
        else if(seconds === 0 && isActv){
            alert("Timer finished!")
            setIsActv(false);
            clearInterval(interval)
        }

        return () => clearInterval(interval);
    } , [isActv,seconds])


    const start = () => setIsActv(true)
    const stop = () => setIsActv(false)
    const clear = () => {
        setIsActv(false)
        setSeconds(starterSeconds);
    };



    return {seconds ,  isActv , start , stop , clear};


}