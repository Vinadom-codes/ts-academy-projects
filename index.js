const express = require('express');
const app = express();
const PORT = 5000;
app.use(express.json());

app.get('/', (req,res) => {
    res.send('Hello User')
});

const products = [
    {
        id: 1,
        name: "Redmi A5",
        price: "140000",
        description: "mobile phone",
        size: "45 pixels",
        color: "black",
        quantity: "1"
    }
];

let nextId = 3;


// CREATING A PRODUCT
app.post('/api/products', (req, res) => {
    const {name, price, description, size, color, quantity} = req.body || {};

    if (!name || !price || !size || !color || !quantity) {
        return res.status(400).json({error: 'the fields must not be empty'});
    }

    const newProduct = {
        id: nextId++, 
        name, 
        price:Number(price), 
        description: description || 'No description', 
        size:Number(size), 
        color, 
        quantity:Number(quantity)
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
})

// GETTING ALL PRODUCTS
app.get('/api/products', (req, res) => {
    res.status(200).json(products)
});

// GETTING A PRODUCT BY ID
app.get('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const getProduct = products.find(product => product.id === id);
    if(!getProduct) {
        res.status(404).json({error: 'product not found'});
    };
    res.status(200).json(getProduct);
});

// UPDATING A PRODUCT BY ID
app.put('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find(product => product.id === id);
    if (!product) {
        res.status(404).json({error: 'product not found'});
    };

    const {name, price, description, size, color, quantity} = req.body;

    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;
    if (description !== undefined) product.description = description;
    if (size !== undefined) product.size = size;
    if (color !== undefined) product.color = color;
    if (quantity !== undefined) product.quantity = quantity;

    res.status(200).json(product);

})

// DELETE A PRODUCT BY ID
app.delete('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = products.findIndex(product => product.id === id);

    if(index === -1) {
        return res.status(404).json({error: 'product not found'});
    };

    res.send(index);

    const deletedProduct = products.splice(index, 1);
    res.status(200).json({message: 'product deleted', product:  deletedProduct[0]});
});


app.listen(PORT, () => {
    console.log(`app running on port ${PORT}`)
})

