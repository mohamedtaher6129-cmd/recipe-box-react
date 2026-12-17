export const srchRecipes = (recipes,key) =>{
    try{


        if (!recipes) {
            throw new Error("Invalid input: you should write all details with the correct format");
        }


        if(!key) return recipes;
        const checker = key.toLowerCase().trim();
        
        return recipes.filter((recipe) => {
            const matchTitle = recipe.title.toLowerCase().includes(checker)
            const matchIngred = recipe.ingredients.some(ing =>
                ing.toLowerCase().includes(checker)
            );
            return matchTitle || matchIngred
        })
    }
    catch(err){
        console.error("Custom Error: "+ err.message);
        return [];
    }
    finally{
        console.log("Search Completed");
    }
}





export const filterRecipes = function(recipes,category,difficulty){
    
    try{


        if (!recipes) {
            throw new Error("Invalid input: you should write all details with the correct format");
        }


        return recipes.filter(recipe => {

            const categoryMtch = !category || category === "All" || recipe.category === category

            const difficultyMtch = !difficulty || difficulty === "All" || recipe.difficulty === difficulty;

            return categoryMtch && difficultyMtch
        })
    }
    catch (error){
        console.error("Filter Error: " + error.message);
        return [];
    }
    finally{
        console.log("Filter Completed")
    }
}




export const getTitle = function(recipes){
    try{

        if (!recipes) {
            throw new Error("Invalid input: you should write all details with the correct format");
        }


        return recipes.map((recipe) => recipe.title)
    }
    catch(error){
        console.error(`Custom Error: ${error.message}`)
        return [];
    }
    finally{
        console.log("Operation Completed")
    }
}





export const calcCookTime = function(recipes){
    try{


        if (!recipes) {
            throw new Error("Invalid input: you should write all details with the correct format");
        }

        
        return recipes.reduce((total,recipe) => {
            const time = parseInt(recipe.cookTime) || 0
            return total + time
        },0)
    }
    catch(err){
        console.error(`Custom Error: ${err.message}`)
        return 0;
    }
    finally {
        console.log("Operation completed");
    }
}