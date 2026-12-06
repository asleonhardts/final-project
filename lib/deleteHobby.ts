//The Entire file is responsible by: Vicky
//this file deletes one hobby post from mongodb, but only if the logged in user is the author of that post
"use server";

import getCollection, {HOBBIES_COLLECTION} from "@/db";
import {auth} from "@/auth";
import {ObjectId} from "mongodb";

export default async function deleteHobby(id: string): Promise<boolean> {
    const session = await auth();

    //if the user has not logged in, he is not allowed to delete
    if (!session?.user?.email) {
        return false;
    }

    const hobbiesCollection = await getCollection(HOBBIES_COLLECTION);

    //only delete the post whose _id matches and whose authorEmail is the logged in user's email
    //so if someone tries to delete another person's post, nothing matches and nothing is deleted
    const res = await hobbiesCollection.deleteOne({
        _id: new ObjectId(id), //MongoDB stores _id as an ObjectId
        authorEmail: session.user.email,
    });

    //check if there is indeed one post being deleted
    return res.deletedCount === 1;
}