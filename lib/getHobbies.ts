// Entire file responsible by: Gabrielle
// Retrieves all hobby forms from MongoDB

import getCollection, { HOBBIES_COLLECTION} from "@/db";
import {HobbyProps} from "@/types";
import {connection} from "next/server";

export default async function getHobbies(): Promise<HobbyProps[]> {
    //waits for incoming request before executing the rest of the commands
    await connection();

    const hobbiesCollection = await getCollection(HOBBIES_COLLECTION);

    //Retrieves every post and puts it into an array.
    const hobbies = await hobbiesCollection.find().toArray();

    //Converts the posts into HobbyProps
    return hobbies.map((hobby) => ({
        id: hobby._id.toHexString(),
        author:hobby.author,
        authorEmail: hobby.authorEmail,
        hobby: hobby.hobby,
        tag: hobby.tag,
        title: hobby.title,
        text: hobby.text,
    }));
}