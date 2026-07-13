import bcrypt from 'bcrypt';

export const passwordHash = async (password) => {
    try {
        const salt = 10;
        const hash = await bcrypt.hash(password, salt);
        return hash;
    } catch (error) {
        console.log(error);
    }
}

//Comparing the password against the password provided in the constructor
export const passwordCompare = async (password, hash) => {
    try {
        const result = await bcrypt.compare(password, hash);
        return result;
    } catch (error) {
        console.log(error);
    }
}