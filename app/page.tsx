//The entire file is responsible: Vicky, Gabrielle,

import NewHobbyForm from "../components/NewHobbyForm";
import DisplayHobby from "../components/DisplayHobby";
import getHobbies from "../lib/getHobbies"
import {Suspense} from "react";

//Waiting for MongoDB to return stored posts, so async
async function HobbyList() {
    const hobbies = await getHobbies();

    return <DisplayHobby hobbies={hobbies} />;
}

//Displays temporary message as it waits for the posts to get fetched via Suspense
export default function Home() {
    return (
        <main>
            <Suspense fallback={<p>Loading hobbies...</p>}>
                <HobbyList />
            </Suspense>

            <NewHobbyForm />
        </main>
    );
}
