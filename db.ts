//The Entire file is responsible by: Vicky
//connect our server to MongoDB here once and let other files which require information from db
//to get a collection to deal with

import { MongoClient, Db, Collection} from 'mongodb';

//by making the URI to be string,we can pass it into new MongoClient(), which only accepts a string
const MONGODB_URI = process.env.MONGODB_URI as string;

//if the URI is missing from .env.local, then we throw an error and directly stop
if(!MONGODB_URI){
    throw new Error("MONGODB_URI environment variable is undefined");
}

const DB_NAME="hobby-collector";
export const HOBBIES_COLLECTION="hobbies"; //the name of our collection that stores all the hobby posts

//both two start as null, meaning we have not connected to mongodb or got our own db
let client: MongoClient | null = null;
let db: Db | null = null;

//we use following method to access to our db and get data
async function connect(): Promise<Db> {
    if(!client){
        client = new MongoClient(MONGODB_URI);
        await client.connect();
    }
    return client.db(DB_NAME);
}

//this method allows us to gather the data we achieved from db, then we can use find() or insertOne() to read or write data
export default async function getCollection(
    collectionName: string,
): Promise<Collection>{
    if(!db){
        db=await connect();
    }
    return db.collection(collectionName);
}