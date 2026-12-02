//The Entire file is responsible by: Vicky
//this file creates a new hobby and save it into mongodb
"use server"; //it must be explicitly written out since the client side can call it without running db code in the browser
import getCollection, {HOBBIES_COLLECTION} from "@/db";
import {HobbyProps} from "@/types";

//this is an async function because talking to MongoDB takes time, so we use await to wait for getCollection
//and insertOne to finish before returning
export default async function createHobby(
    author: string,
    hobby: string,
    tag: string,
    title: string,
    text: string,
): Promise<HobbyProps | null> {
    const myHobby={author, hobby, tag, title, text};

    const hobbiesCollection = await getCollection(HOBBIES_COLLECTION);
    const res = await hobbiesCollection.insertOne({...myHobby});

    //if mongodb does not receive the post, then return null
    if (!res.acknowledged) {
         return null;
     }

    //insertedId is the _id that MongoDB generates for this post
    //since the frontend only accepts the string, so we use toHexString() to turn it into a string
    //then we return the post with its "updated" id
    return { ...myHobby, id: res.insertedId.toHexString() };
}