# 🛒 MongoDB eCommerce Database Project

## 📌 Overview

This project demonstrates a basic **eCommerce database system** using MongoDB. It includes collections for products, contacts, orders, and sales, along with examples of CRUD operations and aggregation.

---

## 🗂️ Database Setup

```js
use("ecommerce")
db.dropDatabase()
```

Creates a fresh `ecommerce` database.

---

## 📦 Collections

### 1. Products Collection

Stores product details such as:

* Name
* Price
* Category
* Stock
* Ratings
* Tags
* Created Date

### 2. Contacts Collection

Stores customer messages:

* Name
* Message
* Phone
* Created Date

### 3. Orders Collection

Stores order details:

* Order ID
* User Name
* Products (nested)
* Total Amount
* Status
* Created Date

### 4. Sales Collection

Used for aggregation examples:

* Item
* Price
* Quantity
* Category

---

## 🔍 Basic Queries

### Retrieve Data

```js
db.products.find()
db.products.find({ category: "Electronics" })
db.contacts.find({ name: "Alice" })
db.orders.find({ status: "Delivered" })
```

### Conditional Query

```js
db.products.find({ price: { $gt: 3000 } })
```

### Projection

```js
db.products.find({}, { name: 1, price: 1, _id: 0 })
```

### Sorting & Limiting

```js
db.products.find().sort({ price: -1 }).limit(2)
```

---

## ✏️ Update Operations

### Update Single Document

```js
db.products.updateOne(
  { name: "Wireless Mouse" },
  { $set: { price: 1000 } }
)
```

### Update Multiple Documents

```js
db.products.updateMany(
  { category: "Electronics" },
  { $inc: { stock: 10 } }
)
```

### Add Tag

```js
db.products.updateOne(
  { name: "Wireless Mouse" },
  { $push: { tags: "new" } }
)
```

---

## ❌ Delete Operations

```js
db.contacts.deleteOne({ name: "Alice" })
```

⚠️ Note:

```js
db.indexes.deleteOne({ name: "item_1" })
```

This is incorrect usage. Index deletion should be:

```js
db.sales.dropIndex("item_1")
```

---

## 📊 Aggregation Example

### Total Revenue by Category

```js
db.sales.aggregate([
  {
    $group: {
      _id: "$category",
      totalRevenue: {
        $sum: { $multiply: ["$price", "$quantity"] }
      }
    }
  },
  {
    $sort: { totalRevenue: -1 }
  }
])
```

---

## ⚡ Indexing

### View Indexes

```js
db.sales.getIndexes()
```

### Create Index

```js
db.sales.createIndex({ quantity: 1 })
```

---

## 🚀 Features Covered

* Database creation
* Data insertion (`insertMany`)
* Querying (`find`)
* Updating (`updateOne`, `updateMany`)
* Deleting (`deleteOne`)
* Aggregation (`$group`, `$sum`, `$multiply`)
* Indexing

---

## 🧠 Learning Outcome

By completing this project, you will understand:

* How MongoDB handles NoSQL data
* CRUD operations in real-world scenarios
* Aggregation pipeline basics
* Indexing for performance optimization

---

## 📌 Conclusion

This project is a beginner-friendly implementation of an eCommerce backend using MongoDB. It helps in understanding how data is structured and manipulated in a real-world application.

---

## 👨‍💻 Author

**Pranta Nag**

---
