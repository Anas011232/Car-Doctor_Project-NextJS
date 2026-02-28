import { MongoClient, ServerApiVersion } from 'mongodb';

let client;

export default async function dbConnect(collectionName) {
    const uri = process.env.MONGO_URI;
    
    if (!client) {
        client = new MongoClient(uri, {
            serverApi: {
                version: ServerApiVersion.v1,
                strict: true,
                deprecationErrors: true,
            }
        });
        await client.connect(); 
    }

    return client.db(process.env.DB_NAME).collection(collectionName);
}
