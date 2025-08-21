
const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "https://cloud.mongodb.com/v2/688ba1480b5565229bcdc5c9#/metrics/replicaSet/688ba71a21024b1871946424/explorer/Alunos3DS://leticialapa@admin:23082007 @mobileii.yoepjd3.mongodb.net/?retryWrites=true&w=majority&appName=MobileII";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);
