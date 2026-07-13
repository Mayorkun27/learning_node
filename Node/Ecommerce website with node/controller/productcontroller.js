import productModel from "../models/productmodel.js"
import colors from "colors"
import multer from "multer"

export const uploadProducts = async (req, res) => {
   try {
    const {productName, productQuantity, productDescription, productPrice, productCategory, productImage} = req.body
    const imageURL = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
    console.log(req.file.filename);
    if (!productName) {
        res.send("Enter a Name for your Product")
    }
    if (!req.file) {
        res.send("Upload an Image for your Product")
    }
    if (!productQuantity) {
        res.send("Enter the available quantity for your products")
    }
    if (!productDescription) {
        res.send("Enter the description for your products")
    }
    if (!productPrice) {
        res.send("Enter the price for your products")
    }
    if (!productCategory) {
        res.send("Enter the category for your products")
    }

    const newProduct = await new productModel({Name, Quantity, Description, Price, Category, Image: imageURL}).save()
    res.status(200).send({
        success: true,
        msg: "Product uploaded successfully",
        newProduct
    })
    console.log(newProduct);
   } catch (error) {
    res.status(500).send({
        success : false,
        msg : error.message
    });
   }
}

export const getProducts = async (req, res) => {
    try {
        const allProducts = await productModel.find();
        let data = res.json(allProducts);
        console.log(data);
    } catch (error) {
        res.status(404);
        res.end(error)
    }
}