import React, { useEffect, useState } from 'react';
import { Recipe } from '../utils/Recipe';
import { titleValid, timerValid } from '../utils/validators';









export default function RecipeForm({ editingRecipe, onSaveRecipe, onCancelEdit }){

    const [title, setTitle] = useState('');
    const [ingredients, setIngredients] = useState('')
    const [instructions, setInstructions] = useState('')
    const [cookTime, setCookTime] = useState('')
    const [category, setCategory] = useState('Healthy')
    const [difficulty, setDifficulty] = useState('Easy')


    useEffect(() => {
        if(editingRecipe) {
            setTitle(editingRecipe.title || '')
            setIngredients(Array.isArray(editingRecipe.ingredients) ? editingRecipe.ingredients.join(', ') : editingRecipe.ingredients || '')
            setInstructions(editingRecipe.instructions || '');
            setCookTime(editingRecipe.cookTime || '')
            setCategory(editingRecipe.category || 'Healthy')
            setDifficulty(editingRecipe.difficulty || 'Easy')
        }
        else{
            resetForm()
        }
    } , [editingRecipe]);


    const resetForm = () => {
        setTitle("");
        setIngredients('')
        setInstructions("")
        setCookTime('')
        setCategory("Healthy")
        setDifficulty('Easy');
        setErrs({})
    }




    const [errs,setErrs] = useState({})


    const submitHandel = (event) => {
        event.preventDefault();
        let newErrs = {};


        if(!titleValid(title)){
            newErrs.title = "number of characters must be greater than or equal 2"

        }



        if(!timerValid(cookTime)){
            newErrs.cookTime = "Invalid Time ex: 12, 12 mins, 1 hour"
        }


        if(!ingredients.trim()){
            newErrs.ingredients = "Enter minmum 1 ingrediant"
        }


        if(Object.keys(newErrs).length > 0){
            setErrs(newErrs);
            return;
        }


        const ingList = ingredients
            .split(",")
            .map((ing) => ing.trim())
            .filter((item) => item !== "")


        const id = editingRecipe ? editingRecipe.id : Date.now();
        const newRec = new Recipe(
            id,
            title,
            ingList,
            instructions,
            cookTime,
            category,
            difficulty
        )

        onSaveRecipe(newRec);

        resetForm()
    }




    const styleField = {
        boxSizing: 'border-box',
        border: '1px solid #c8c3c3',
        padding: '9px 12px',
        marginTop: '7px',
        outline: 'none',
        width: '100%',
        borderRadius: '6px',
        fontSize: '14px',
        backgroundColor: '#f8efef',
    }

    return(
        <>
            <form onSubmit={submitHandel} style={{
                padding:"16px",
                border:'1px solid #ddd',
                marginBottom:"19.7px",
                backgroundColor:"#f9f9f9",
                borderRadius:'8px',
                margin:"0 auto",
                // maxWidth:"634px",
                boxShadow: '0 5px 11px rgba(0,0,0,0.0799)'
            }}>
                <h2 style={{marginTop:0,paddingBottom: '10px',color:"#2c4e50",borderBottom:'2px double #f0f0f0'}}>{editingRecipe ? 'Edit Recipe' : 'Add Recipe'}</h2>

                <div style={{marginBottom:'10px'}}>
                    <label style={{ fontWeight: '600', color: '#345e4f' }}>Recipe Title</label>
                    <input type='text' placeholder='Recipe Title' value={title}
                           onChange={(event) => setTitle(event.target.value)}
                           style={styleField}/>

                    {errs.title && <small style={{color:"red"}}>{errs.title}</small>}
                    
                </div>

                
                <div style={{marginBottom:'10px'}}>
                    <label style={{ fontWeight: '600', color: '#344e5e' }}>Ingrediants</label>
                    <input type='text' placeholder='Ingrediants [separated by commas, ex:(Water,Eggs)]' value={ingredients}
                           onChange={(event) => setIngredients(event.target.value)}
                           style={styleField}/>

                    {errs.ingredients && <small style={{color:"red"}}>{errs.ingredients}</small>}
                    
                </div>


                <div style={{marginBottom:'10px'}}>
                    <label style={{ fontWeight: '600', color: '#34495e' }}>Cooking Timer</label>
                    <input type='text' placeholder='Cooking Time' value={cookTime}
                           onChange={(event) => setCookTime(event.target.value)}
                           style={styleField}/>

                    {errs.cookTime && <small style={{color:"red"}}>{errs.cookTime}</small>}
                    
                </div>


                <label style={{ fontWeight: '600', color: '#34495e'}}>Recipe Categrory And Difficulty</label>
                <div style={{marginBottom: '10px', display: 'flex',gap: '10px',marginTop:"7px" }}>

                    <select value={category} onChange={(e) => setCategory(e.target.value)}
                            style={{flex:1, padding:"8px", borderRadius:"12px",backgroundColor: '#f8efef',color:"rgb(208, 36, 36)"}}>
                                
                            <option value="Healthy">Healthy</option>
                            <option value="Fast Food">Fast Food</option>
                            <option value="Sweet">Sweet</option>

                    </select>



                    <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}
                            style={{flex:1, padding:"8px", borderRadius:"12px",backgroundColor: '#f8efef',color:"rgb(208, 36, 36)"}}>
                                
                            <option value="Hard">Hard</option>
                            <option value="Medium">Medium</option>
                            <option value="Easy">Easy</option>

                    </select>


                </div>

                <div style={{marginBottom:'10px'}}>
                    <label style={{ fontWeight: '600', color: '#34495e' }}>Instructions</label>
                    <textarea placeholder='Instructions' value={instructions}
                              onChange={(e) => setInstructions(e.target.value)} rows = "3"
                              style={styleField}/>
                            
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                    <button type='submit' style={{
                        padding: '10px 20px',
                        backgroundColor: '#4b9094',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                    }}>
                        {editingRecipe ? 'Update Recipe' : 'Save Recipe'}
                    </button>

                    {editingRecipe && (
                        <button 
                            type="button" 
                            onClick={onCancelEdit} 
                            style={{
                                padding: '10px 20px',
                                backgroundColor: '#88a3a5',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                fontWeight: 'bold',
                                cursor: 'pointer'
                            }}
                        >
                            Cancel
                        </button>
                    )}
                </div>


            </form>
        </>
    )
}