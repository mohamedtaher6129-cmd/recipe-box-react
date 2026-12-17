import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import About from './components/About';
import Contact from './components/Contact';
import NotFound from './components/NotFound';
import RecipeCard from './components/Card';
import RecipeForm from './components/FormRecipe';
import { Recipe } from './utils/Recipe';
import { srchRecipes, filterRecipes, calcCookTime } from "./utils/helpers";


const samples = [
    new Recipe(1,"Boiled eggs",["eggs","Water","Salt"],"Boils the eggs in the water then put cold water on the eggs and peel the eggs then put salt and serve it"
                ,"15 mins" ,"Healthy","Easy")
    ,
    new Recipe(2,"French fries",["potatoes","oil","salt"],"Bring a pan put the oil make the oil heat then peel the potatoes cut it into small pieces then check if the oil is heated put the small pieces into the pan then put salt on the fries and serve it"
                ,"10 mins","Fast Food","Medium")
]




function Home(){
    const [recipes,setRecipes] = useState(() =>{

    const saved = localStorage.getItem('recipes');
    if(saved){
        try{
            const parsedData = JSON.parse(saved);

            return parsedData.map(
                r => new Recipe(r.id, r.title, r.ingredients, r.instructions, r.cookTime, r.category, r._difficulty || r.difficulty)
            );


        }
        catch(err){
            console.error("Failed to parse data from localStorage",err)
        }
    }
    return samples
  })

  useEffect(() => {
    localStorage.setItem('recipes', JSON.stringify(recipes));
  },[recipes]);

    const [editingRecipe, setEditingRecipe] = useState(null);
    const [srchChecker,setSrchChecker] = useState("")
    const [selectedCategory,setSelectedCategory] = useState("All")
    const [selectedDifficulty,setSelectedDifficulty] = useState("All");


    const handleSaveRecipe = (recipeData) => {
            if (editingRecipe) {

                    setRecipes(prev => prev.map(r => r.id === editingRecipe.id ? recipeData : r));
                    setEditingRecipe(null);

            } 
            else {

                    setRecipes(prev => [recipeData, ...prev]);


            }
        };

    const handleEdit = (recipe) => {
    setEditingRecipe(recipe);
    };


    const recipesFiltered = filterRecipes(
    srchRecipes(recipes, srchChecker),
    selectedCategory,
    selectedDifficulty
    );


    const del = function(id){
        const isConfirmed = window.confirm("Are you sure to delete this recipe?");
        if (isConfirmed) {
            setRecipes((prevRecipes) => prevRecipes.filter(r => r.id !== id));
    }
    };





    return(
        <>
            <div style = {{maxWidth:"855px" , margin:"0 auto", padding:'20px' , fontFamily:"sans-serif"}}>
                <h1>Recipe Box</h1>

            <RecipeForm 
                onSaveRecipe={handleSaveRecipe} 
                editingRecipe={editingRecipe} 
                onCancelEdit={() => setEditingRecipe(null)} />

                <div style={{marginBottom:"20px",marginTop:"15px",display:'flex',gap:"10px",flexWrap:"wrap"}}>

                    <input style={{padding:"8px",flex:1,borderRadius:'14px',border:"2px solid #1eb4bc",outline:'none',}} value={srchChecker} onChange={(event) => setSrchChecker(event.target.value)}
                           type='text' placeholder='Search Here'/>




                    <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}
                            style={{padding:"7.87px",borderRadius:'10px',color:"#33a9b0"}}>
                            
                            <option value="All">All Categories</option>
                            <option value="Healthy">Healthy</option>
                            <option value="Fast Food">Fast Food</option>
                            <option value="Sweet">Sweet</option>

                    </select>

                    <select style={{padding:"7.87px",borderRadius:'10px',color:"#33a9b0"}} value={selectedDifficulty} onChange={(e) => setSelectedDifficulty(e.target.value)}>

                        <option value="All">All Difficlties</option>
                        <option value="Hard">Hard</option>
                        <option value="Medium">Medium</option>
                        <option value="Easy">Easy</option>

                    </select>

                </div>


                <p><strong>Total Cook Time:</strong>{calcCookTime(recipesFiltered)} mins</p>

                <div>
                    {recipesFiltered.length > 0 ? (
                        recipesFiltered.map(rec => (
                            <RecipeCard key={rec.id} recipe={rec} onDel={del} onEdit={handleEdit}/>
                        ))
                    ) : (<p>Empty</p>)
                    }
                </div>

            </div>
        </>
    )


}



export default function App() {
    return (
        <>
            <Navbar />
            <Routes>

                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
            </Routes>

        </>
    );
}