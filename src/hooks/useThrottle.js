
import {useEffect,useRef} from "react";

function useThrottle(callback,delay){
    const lastRun=useRef(0);

    useEffect(()=>{
        function handleScroll(){
            const now=Date.now();

            if(now-lastRun.current>=delay){
                callback();
                lastRun.current=now;
            }
        }

        window.addEventListener("scroll",handleScroll);

        return ()=>{
            window.removeEventListener("scroll",handleScroll);
        };
    },[callback,delay]);
}

export default useThrottle;
