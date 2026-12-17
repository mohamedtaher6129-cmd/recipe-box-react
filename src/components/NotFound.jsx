import { Link } from 'react-router-dom';
import React from 'react';


export default function NotFound() {
    return(
        <>
            <div style={{
                padding:"60px 20px",
                backgroundColor:"#fff",
                marginTop:"20px",
                boxShadow:'0 4px 12px rgba(0,0,0,0,0.09)',
                borderRadius:'13px',
                textAlign:"center"
            }}>
                <h1 style={{fontSize:'72px',margin:'0',color:'#610d83f4'}}>404</h1>
                <h2 style={{color:"#194860",marginBottom:"10px"}}>Page isn't existed</h2>
                <p style={{color:"#bd727c", marginBottom:"23px"}}>There is no page with this url</p>

                
                <Link to="/" style={{padding:"10px 20px",backgroundColor:"#1abbb3",color:"#fff",borderRadius:"7px",fontWeight:"bold" , textDecoration:"none"}}>
                    Back Home
                </Link>
            </div>
        </>
    )
}