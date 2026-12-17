import React from 'react';
import { timer} from '../hooks/timer';

export default function RecipeCard({recipe,onDel,onEdit}){

    const timeSec = parseInt(recipe.cookTime) * 60 || 300;
    const {seconds ,  isActv , start , stop , clear} = timer(timeSec);

    const format = (sec) => {
        const mins = Math.floor(sec / 60)
        const secs = sec % 60;
        return `${mins}:${secs < 10 ? '0' : ""}${secs}`
    }

    

    if(!recipe) return null;

    
    const getDifficulty = function(difficulty){

        const val = difficulty ? difficulty.toString().toLowerCase().trim() : '';


        const cardStyle = {
            padding: '4px 10px',
            borderRadius: '5px',
            fontSize: '13px',
            fontWeight: 'bold', 
        }


        switch (val) {
            case "easy":
                return {...cardStyle ,backgroundColor:'#ceefd6', color: '#155b25' };
                break;
            
            case "medium":
                return{...cardStyle,backgroundColor: '#f0e6c4', color: '#7e6107'}
                break;
            
            case "hard":
                return {...cardStyle, backgroundColor: '#e4c7ca', color: '#71151e' };
                break;
            default:
                return{...cardStyle,backgroundColor: '#eee', color: '#555'}
                break;
        }
    }


    const btnStyle = {
        padding: '6px 12px',
        border: 'none',
        borderRadius: '4px',
        backgroundColor: '#2d8d92',
        color: '#fff',
        cursor: 'pointer',
        fontWeight: '500'
    }




    const difficultyVal = recipe.difficulty || recipe._difficulty || '';

    return(
        <>
            <div style = {{
                ...getDifficulty(difficultyVal),
                boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                border: '2px solid #ccc',
                margin: '11px',
                borderRadius: '7.89px',
                padding: '16px',
            }}>

                <h2 style={{marginTop:0}}>{recipe.title}</h2>

                <p>
                    <strong>Category:</strong> {recipe.category}
                </p>

                <p><strong>Cook Timer:</strong> {recipe.cookTime}</p>

                <div style={{
                    backgroundColor: "#f4f4f4",
                    margin:"10px 0",
                    padding:"10px",
                    borderRadius:'6px',
                }}>
                    <strong>Timer:</strong>
                    <span style={{fontFamily:"monospace",fontSize:'18px',fontWeight:"bold"}}>
                        {format(seconds)}
                    </span>

                    <div style={{display:"flex",gap:"6px",marginTop:'8px'}}>
                        {!isActv ? (
                            <button style={btnStyle} onClick={start}>Start</button>
                            ) : (
                            <button style= {{...btnStyle, backgroundColor: '#e67e22'}} onClick={stop}>Pause</button>
                            )}
                            <button style={{ ...btnStyle, backgroundColor: '#7f8c8d' }} onClick={clear}>Reset</button>
                    </div>
                </div>

                <div>
                    <strong>Ingredients:</strong>
                    <ul>
                        {recipe.ingredients.map((ing,index) => 
                            <li key={index}>{ing}</li>
                        )}
                    </ul>
                </div>


                <p><strong>Instrctions</strong> {recipe.instructions}</p>


                <div style={{marginTop:'10px',display:"flex", gap:"8px"}}>
                    {onEdit && <button style={btnStyle} onClick={() => onEdit(recipe)}>Edit</button>}
                    {onDel && <button onClick={() =>onDel(recipe.id)} style={{...btnStyle,backgroundColor:"red"}}>Delete</button>}
                </div>
                
            </div>
        </>
    )
}