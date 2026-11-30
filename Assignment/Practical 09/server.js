const express = require('express');

 const app = express();
 const PORT = 8000;

 app.use(express.json());

 //Product Data
 let products = [
  {id: 1, name: 'Wireless Headphone', price: 1499, category: 'Electronics', stock: 10},
  {id: 2, name: 'Smart Watch', price: 2500, category: 'Accessories', stock: 40},
  {id: 3, name: 'Laptop bag', price: 1000, category: 'Bags', stock: 30},
  {id: 4, name: 'iPhone ', price: 120000, category: 'Phone', stock: 20},
  {id: 5, name: 'Microphone', price: 1500, category: 'Electronics', stock: 15}
 ];

 //Get1 - all products
 app.get('/products',(req, res) => {
  res.status(200).json(products);
 });

 // Get 2 - Single Product
 app.get('/products/:id',(req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));

  if(!product) {
    return res.status(404).json({message: 'Product not found'});
  }

  res.status(200).json(product);
 });

 //3.POST - Add New Product
 app.post('/products', (req, res) => {
  const newProduct = {
    id:product.length > 0
    ? Math.max(...products.map(p => p.id)) + 1
    :1,
  name: req.body.name,
  price:req.body.price,
  category: req.body.category,
  stock: req.body.stock
};

products.push(newProduct);

res.status(201).json({
  message: 'Product added sucessfully',
  product: newProduct
  });

});

//4 PUT: Update Product
app.put('/products/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));

  if(!product) {
    return res.status(404).json({message: 'Product not found'});
  }


    product.name = req.body.name ?? product.name;
    product.price = req.body.price ?? product.price;
    product.category = req.body.category ?? product.category;
    product.stock = req.body.stock ?? product.stock;

    res.status(200).json({
        message: 'Product updated successfully',
        product: product
    });
});

// 5. DELETE - Delete Product
app.delete('/products/:id', (req, res) => {
    const index = products.findIndex(p => p.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: 'Product not found' });
    }

    const deletedProduct = products.splice(index, 1);

    res.status(200).json({
        message: 'Product deleted successfully',
        product: deletedProduct[0]
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
