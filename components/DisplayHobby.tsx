// Entire file responsible by: Gabrielle
//Displays hobby posts retrieved from MongoDB.

"use client";

import {HobbyProps} from "@/types";
import style from "styled-components";
import styled from "styled-components";
import DeleteButton from "@/components/DeleteButton";

const PostContainer = style.div`
    margin: 0 auto;
    box-sizing: border-box;
    width: 80%;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 20px 0;
`;

const PostCard = styled.div`
    background-color: white;
    border-radius: 10px;
    border: 1px solid #c7d3e8;
    padding: 20px;
`;

const PostTitle = styled.h2`
    color: #29496e;
    margin:0;
`;

const PostAuthor = styled.p`
    color: #718096;
    font-size: 14px;
`;

const PostTag = styled.span`
    background-color: #dce9f8;
    color: #29496e;
    padding: 5px 12px;
    border-radius: 15px;
    margin-right: 8px;
    font-size: 14px;
`;

//Receives array of hobby posts as prop and generates a corresponding HTML element for each
export default function DisplayHobby({hobbies, currentEmail}:{hobbies: HobbyProps[], currentEmail: string | null | undefined}) {
    return (
        <PostContainer>
            {hobbies.map((hobby) => (
                <PostCard key={hobby.id}>
                    <PostTitle>{hobby.title}</PostTitle>
                    <PostAuthor>Posted by {hobby.author}</PostAuthor>
                    <PostTag>{hobby.hobby}</PostTag>
                    <PostTag>{hobby.tag}</PostTag>
                    <p>{hobby.text}</p>
                    {currentEmail && hobby.authorEmail === currentEmail && <DeleteButton id={hobby.id} />}
                </PostCard>
            ))}
        </PostContainer>
    );
}