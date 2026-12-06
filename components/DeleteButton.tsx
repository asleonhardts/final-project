//The Entire file is responsible by: Vicky
//a delete button shown on the user's own posts, it calls deleteHobby and refreshes the list after deleting
"use client";
import styled from "styled-components";
import deleteHobby from "@/lib/deleteHobby";
import {useRouter} from "next/navigation";

const StyledButton = styled.button`
    margin: 0 auto;
    box-sizing: border-box;
    padding: 6px 14px;
    background-color: white;
    color: #b42318;
    border: 1px solid #b42318;
`;

//the input id is the id from HobbyProps，so deleteHobby knows which post to delete
export default function DeleteButton({id}: {id: string}) {
    //be used to automatically refresh the page after the post is deleted, so it disappears from the list
    const router = useRouter();

    return (
        //it is an async function because deleteHobby talks to MongoDB on the server, so we need await to wait for the result
        <StyledButton onClick={async () => {
            //send the post's id to the server, the server checks if the logged in user is the author
            const ok = await deleteHobby(id);
            //if it was deleted, refresh so the post disappears from the list without reloading the page
            if (ok) {
                router.refresh();
            }
        }}>
            Delete Me
        </StyledButton>
    );
}