  import express from 'express';
import multer from 'multer';
import path from 'path';
import mongoose from 'mongoose';
import productModels from '../models/productmodels.js';




// Route to handle file upload and create a new product
export const productUpload = async (req, res) => {
  try {
    // Extract product data from the request body
    const { name, quantity, description, price, category, image } = req.body;
    const imageURL = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    // const imageURL = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

    console.log(req.file.filename);
    // Create a new product instance
    const product = new productModels({
      name,
      quantity,
      description,
      price,
      category,
      // Add file information to the product object
      image: imageURL
    });

    // Save the product to the database
    await product.save();

    // Send a success response
    res.status(201).json({ success: true, message: 'Product created successfully' });
  } catch (error) {
    // Send an error response if something goes wrong
    res.status(500).json({ success: false, error: error.message });
  }
};


export const getProduct = async (req, res) => {
  try {
      const allProducts = await productModels.find();
      console.log(allProducts);
      res.json(allProducts)
  } catch (error) {
      res.status(404);
      res.end(error);
  }
}