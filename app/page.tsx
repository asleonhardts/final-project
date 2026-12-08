//The entire file is responsible: Vicky, Gabrielle,

import NewHobbyForm from "../components/NewHobbyForm";
import DisplayHobby from "../components/DisplayHobby";
import getHobbies from "../lib/getHobbies"
import {Suspense} from "react";
import {auth} from "@/auth";
import AuthButton from "../components/AuthButton";

//Waiting for MongoDB to return stored posts, so async

//Vicky starts here
async function HobbyList() {
    const hobbies = await getHobbies();
    const session = await auth();

    return <DisplayHobby hobbies={hobbies} currentEmail={session?.user?.email} />;
}
//Vicky ends here


//Vicky starts here
//auth() checks on the server who is logged in, then we pass their name to AuthButton
//it is a separate async function wrapped in Suspense, so the rest of the page doesn't have to wait for the login check
async function AuthBar() {
    const session = await auth();
    return <AuthButton name={session?.user?.name} />;
}

//same idea as AuthBar: we check who is logged in and pass their name to NewHobbyForm,
//so the form only shows up when someone is logged in
async function FormSection() {
    const session = await auth();
    return <NewHobbyForm name={session?.user?.name} />;
}
//Vicky ends here

//Displays temporary message as it waits for the posts to get fetched via Suspense
//added by Vicky: auth() checks on the server who is logged in, then we pass their name to AuthButton
export default function Home() {
    return (
        <main>
            {/*Vicky starts here*/}
            <Suspense fallback={<p>Checking login...</p>}>
                <AuthBar />
            </Suspense>

            <Suspense fallback={<p>Checking login...</p>}>
                <FormSection />
            </Suspense>
            {/*Vicky ends here*/}

            <Suspense fallback={<p>Loading hobbies...</p>}>
                <HobbyList />
            </Suspense>

        </main>
    );
}
