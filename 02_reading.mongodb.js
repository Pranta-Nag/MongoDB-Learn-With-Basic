use("ecommerce");

//db.products.find();// Retrieve all products

//db.products.find({ category: "Electronics" });//

//db.contacts.find({ name: "Alice" });// Find contact by name

//db.orders.find({ status: "Delivered" });// Find orders by status

//db.products.find({ price: { $gt: 3000 } });// Find orders with total greater than 3000

// db.products.find({}, { name: 1, price: 1, _id: 0 } );// Find products with only name and price fields

// db.products.find().sort({ price: -1 }).limit(2);// Find products sorted by price in descending order

db.products.find({ name: "Wireless Mouse" });// Find products with "wireless" tag