import mongoose from 'mongoose';



const productSchema = new mongoose.Schema({
  name: {
    type: String
  },
  quantity: {
    type: Number
  },
  description: {
    type: String
  },
  price: {
    type: Number
  },
  category: {
    type: String
  },
  image: {
    type: String, // Update the image field type to String
    required: true // If image is required
  }
}, { timestamps: true });

export default mongoose.model('Product', productSchema);
