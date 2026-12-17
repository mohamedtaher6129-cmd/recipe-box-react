import React from "react";



export default function About(){
    return(
        <>
            <div style={{
                padding: '24px',
                backgroundColor: '#ffffff',
                border: '1px solid #ddd',
                boxShadow: '0 5px 11px rgba(0,0,0,0.0799)',
                borderRadius: '8px',
                maxWidth: '634px',
                margin: '0 auto',
                }}>

                <h2 style={{marginTop: 0, color: '#2c4e50', borderBottom: '2px double #f0f0f0', paddingBottom: '10px' }}>About My Website</h2>


                <p style={{color: '#34495e', lineHeight: '1.6'}}>
                    Welcome to <strong>Recipe Box</strong>! A simple app for food recipes and the most friendly user intrface
                </p>

                <div style={{
                    borderLeft: '4px solid #4b9094',
                    padding: '12px',
                    color: '#2c4e50',
                    backgroundColor: '#eef6f7',
                    marginTop: '21px',
                    borderRadius: '6.6px',
                }}>
                    You can add ,edit delete customise your recipes easily and fast
                </div>
            </div>
        </>
    )
}