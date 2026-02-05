//import the express module
import express from 'express';

//create an express application
const app = express();

//define a port number where server will listen
const PORT = 3000;

//enable static file serving
app.use(express.static('public'));

//"Middleware" that allows express to read form data and store it in req.body
app.use(express.urlencoded({extended: true}));

//Create a temp array to store orders
const orders = [];

//define our main route ('/')
app.get('/', (req, res) => {
    res.sendFile(`${import.meta.dirname}/views/home.html`);
});

//contact route
app.get('/contact-us', (req, res) => {
    res.sendFile(`${import.meta.dirname}/views/contact.html`);
});

//confirmation route
app.get('/thank-you', (req, res) => {
    res.sendFile(`${import.meta.dirname}/views/confirmation.html`);
});

//submit order route
//{"fname":"asd","lname":"asd","email":"asd","method":"pickup","toppings":["pepperoni"],"size":"medium","comments":"","discounts":"on"}
app.post('/submit-order', (req, res) => {
    //create a JSON object to store the order data
    const order = {
        fname: req.body.fname,
        lname: req.body.lname,
        email: req.body.email,
        method: req.body.method,
        toppings: req.body.toppings ? req.body.toppings : "none",
        size: req.body.size,
        comments: req.body.comments,
        timestamp: new Date()
    };

    //add order object to orders array
    orders.push(order);

    res.sendFile(`${import.meta.dirname}/views/confirmation.html`);
});

//admin route
app.get('/admin', (req, res) => {
    res.send(orders);
});

//start server and listen on the designated port
app.listen(PORT, () => {
    console.log(`Server is running great at http://localhost:${PORT}`);
});