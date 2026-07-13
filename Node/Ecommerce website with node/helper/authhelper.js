import bcrypt from "bcrypt";


//function to hash the users inputed password
export const passwordHash = async (password) => {
    try {
        const salt = 10;
        const hash = await bcrypt.hash(password, salt);
        return hash;
    } catch (error) {
        console.log(error);
    }
}

//Comparing the inputed password on login to the password provided on register
export const passwordCompare = async (password, hash) => {
    try {
        const result = await bcrypt.compare(password, hash)
        return result;
    } catch (error) {
        console.log(error);
    }
}