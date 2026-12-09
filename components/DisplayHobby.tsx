// Entire file responsible by: Gabrielle
//Displays hobby posts retrieved from MongoDB.

"use client";

import {HobbyProps} from "@/types";
import style from "styled-components";
import styled from "styled-components";
import DeleteButton from "@/components/DeleteButton";
import SearchBar from "../components/SearchBar";
import {useState} from "react";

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
    const [search, setSearch] = useState("");

    const searchText = search.toLowerCase().trim();
    const filteredHobbies = hobbies.filter((hobby) => {
        if (searchText === "") return true;

        const matchesTitle = hobby.title.toLowerCase().includes(searchText);
        const matchesText = hobby.text.toLowerCase().includes(searchText);
        const matchesHobby = hobby.hobby.toLowerCase().includes(searchText);
        const matchesTag = hobby.tag.toLowerCase().includes(searchText);

        return matchesTitle || matchesText || matchesHobby || matchesTag;
    });

    return (
        <>
            <SearchBar search={search} onSearch={setSearch} />
            <PostContainer>
                {filteredHobbies.length > 0 ? (
                    filteredHobbies.map((hobby) => (
                        <PostCard key={hobby.id}>
                            <PostTitle>{hobby.title}</PostTitle>
                            <PostAuthor>Posted by {hobby.author}</PostAuthor>
                            <PostTag>{hobby.hobby}</PostTag>
                            <PostTag>{hobby.tag}</PostTag>
                            <p>{hobby.text}</p>
                            {currentEmail && hobby.authorEmail === currentEmail && <DeleteButton id={hobby.id} />}
                        </PostCard>
                    ))
                ) : (
                    <p>No hobbies found.</p>
                )}
            </PostContainer>
        </>
    );
}