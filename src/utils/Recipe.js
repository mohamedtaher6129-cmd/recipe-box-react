export class Recipe {
    constructor(id,title,ingredients,instructions, cookTime, category, difficulty){

        this.id = id;
        this.title=title
        this.ingredients= ingredients;
        this.instructions = instructions
        this.cookTime=cookTime
        this.category = category
        this.difficulty = difficulty;

    }

    get difficulty(){
        return this._difficulty;
    }

    set difficulty(value){

        let allowed = ["Easy","Medium","Hard"]

        if(!allowed.includes(value)){
            throw new Error(`Invalid difficulty option: ${value} chose from [Easy , Medium , Hard]`);
            
        }

        this._difficulty = value
    
    }
}