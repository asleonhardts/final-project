//The Entire file is basically responsible by: Vicky,
//and Gabrielle adds the automatic refresh to it
//NewHobbyForm: allow the users to create a hobby post to fill in and send it to the db
"use client";
import {useState} from "react";
import {TextField, Button} from "@mui/material";
import styled from "styled-components";
import createHobby from "@/lib/createHobby";
import {useRouter} from "next/navigation";

const StyledForm = styled.form`
    margin: 0 auto;
    box-sizing: border-box;
    width: 80%;
    display: flex;
    flex-direction: column;
    padding: 20px;
    border: 1px solid #c7d3e8;
    background-color: white;
`;

//shown instead of the form when the user is  not logged in
const SignInMessage = styled.p`
    margin: 0 auto;
    box-sizing: border-box;
    width: 80%;
    padding: 20px;
    border: 1px solid #c7d3e8;
    background-color: white;
    text-align: center;
`;

export default function NewHobbyForm({name}: {name: string | null | undefined}){
    //added router refresh functions by: Gabrielle
    const router = useRouter();

    //since a post consists of the following 5 parts, we need to use useState() to remember what the user types into each input box,
    //so the values don't get lost when the component re-renders and we can send them to createHobby later
    const[hobby, setHobby] = useState("");
    const [tag, setTag] = useState("");
    const [title, setTitle] = useState("");
    const [text, setText] = useState("");
    //this one is used to tell the user whether their post worked or not
    const [message, setMessage] = useState("");

    //if the user is not logged in, we show a message instead of the form, since only logged in users can post
    if (!name) {
        return <SignInMessage>Sign in with GitHub to share your hobby!</SignInMessage>;
    }

    return (
        <StyledForm onSubmit={async(e) => {
            //this is necessary to prevent the browser from refreshing the whole page after the form is submitted,
            //which would clear all the state
            e.preventDefault();
            //by calling createHobby, we send the 5 values to the server and wait for it to save them into MongoDB
            const ok = await createHobby(hobby, tag, title, text);
            //if the post was saved successfully, then we show "Posted!" and clear the input boxes except author,
            //so the same user doesn't need to type their name again
            if (ok){
                setMessage("Posted!");
                setHobby("");
                setTag("");
                setTitle("");
                setText("");

                //added by: Gabrielle, it requests updated content after post creation without reloading the page.
                router.refresh();
            }
            else{
                setMessage("Something went wrong, please make sure you are signed in and try again");
            }
        }}>
            <TextField label="Hobby" value={hobby} onChange={(e) => setHobby(e.target.value)} />
            <TextField label="Tag" value={tag} onChange={(e) => setTag(e.target.value)} />
            <TextField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <TextField label="Share your hobbies here!" value={text} onChange={(e) => setText(e.target.value)} multiline rows={3} />
            <Button variant="contained" type="submit">Post</Button>
            <p>{message}</p>
        </StyledForm>
    );
}