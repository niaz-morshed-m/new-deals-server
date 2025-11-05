const express = require("express");
const cors = require("cors")
const app = express();
const port = process.env.PORT || 3000;
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const uri =
  "mongodb+srv://user2:Ktccbb0W0lLpSuEn@cluster0.7ybd4ac.mongodb.net/?appName=Cluster0";
// middleware
app.use(cors())
app.use(express.json())
// Ktccbb0W0lLpSuEn




// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

async function run() {
  try {

    await client.connect();

    const db = client.db("smart_db");
    const productsCollection = db.collection("products");

app.get("/products", async (req, res) => {
  const cursor = productsCollection.find();
  const result = await cursor.toArray();
  res.send(result)
});

app.get("/products/:id", async (req, res) => {
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
  const result = await productsCollection.findOne(query);
  res.send(result)
});


app.post("/products", async(req, res) => {
  const newProduct =req.body
  const result = await productsCollection.insertOne(newProduct);
  res.send(result)
});

app.delete("/products/:id",async (req, res)=>{
const id = req.params.id
const query = {_id: new ObjectId(id)}
const result = await productsCollection.deleteOne(query)
res.send(result)
})

app.patch("/products/:id",async (req, res)=>{
const id = req.params.id
const updatedProduct = req.body
const query = {_id: new ObjectId(id)}
const update = { $set: { name: updatedProduct.name, price: updatedProduct.price } };
const options = {};
productsCollection.updateOne(query, update, options);
})


    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {

  }
}
run().catch(console.dir);

