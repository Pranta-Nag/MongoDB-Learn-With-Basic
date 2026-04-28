use("ecommerce");

// db.products.updateOne(
// { name: "Wireless Mouse" },
// { $set: { price: 1000 } }
// ); // Update price of Wireless Mouse

// db.products.updateMany(
// { category: "Electronics" },
// { $inc: { stock: 10 } }
// ); // Increase stock of all Electronics products by 10

db.products.updateOne(
{ name: "Wireless Mouse" },
{ $push: { tags: "new" } }
) // Add "new" tag to Wireless Mouse
