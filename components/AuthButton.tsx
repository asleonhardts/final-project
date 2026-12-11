//The Entire file is responsible by: Vicky

//this file shows a sign in link when no one is logged in, and the user's name +
//a sign out link when someone is logged in

"use client";
import Link from "next/link";
import styled from "styled-components";

const StyledBar = styled.div`
    box-sizing: border-box;
    width: 80%;
    padding: 12px;
    text-align: right;
    display: flex;
    align-items: center;
    justify-content: flex-start;
`;

const AuthLink = styled(Link)`
    margin-left: 12px;
    padding: 8px 16px;
    background-color: #3a6fc9;
    color: white;
    text-decoration: none;
`;

//this function will take a name as an input and return what to show on the page
//name is a string when the user is logged in,
//undefined if the user has not logged in (since the session is null),
//null if the user has logged in but he does not created a name for his account
export default function AuthButton({name}: {name: string | null | undefined}) {
    //if the user has not signed in, then Auth.js has no session for them, so there is no name, then the user will see
    //the button with words "Sign in with Github"
    if(!name){
        return (
            <StyledBar>
                <AuthLink href ="/api/auth/signin?callbackUrl=/">Sign in with Github</AuthLink>
            </StyledBar>
        );
    }
    //if the user has already signed in, then he will see the button with the words "Sign out"
    return(
        <StyledBar>
            Signed in as {name}
            <AuthLink href ="/api/auth/signout?callbackUrl=/">Sign out</AuthLink>
        </StyledBar>
    )
}