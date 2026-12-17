export const titleRegex = /^(?!\s*$).{2,}$/
export const cookTimeRegex = /^\d+(\.\d+)?\s*(mins?|minutes?|hours?|hrs?)?$/



export const titleValid = (title) => {
    if(!title || typeof title !== "string"){
        return false
    }
    return titleRegex.test(title.trim())
}


export const timerValid = (time) => {
    if(!time) return false;

    const strValu = String(time).trim()
    return cookTimeRegex.test(strValu);
}