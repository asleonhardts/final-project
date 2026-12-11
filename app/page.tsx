// This file is responsible by: Vicky, Gabrielle, Alejandra Leonhardt

import NewHobbyForm from "../components/NewHobbyForm";
import DisplayHobby from "../components/DisplayHobby";
import getHobbies from "../lib/getHobbies"
import {Suspense} from "react";
import {auth} from "@/auth";
import AuthButton from "../components/AuthButton";
import Header from "../components/Header";
import Footer from "../components/Footer";

//Waiting for MongoDB to return stored posts, so async

//Vicky starts here
async function HobbyList() {
    const hobbies = await getHobbies();
    const session = await auth();

    return <DisplayHobby hobbies={hobbies} currentEmail={session?.user?.email} />;
}
//Vicky ends here


//Vicky starts here
//same idea as AuthBar: we check who is logged in and pass their name to NewHobbyForm,
//so the form only shows up when someone is logged in
async function FormSection() {
    const session = await auth();
    return <NewHobbyForm name={session?.user?.name} />;
}
//Vicky ends here

//Displays temporary message as it waits for the posts to get fetched via Suspense
export default function Home() {
    return (
        <main>
            <Header/>
            {/*Vicky starts here*/}
            <Suspense fallback={<p>Checking login...</p>}>
                <FormSection />
            </Suspense>
            {/*Vicky ends here*/}

            <Suspense fallback={<p>Loading hobbies...</p>}>
                <HobbyList />
            </Suspense>
            <Footer/>
        </main>
    );
}
