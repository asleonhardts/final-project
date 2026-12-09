// Made by Alejandra Leonhardt
"use client";

import styled from "styled-components";

const SearchDiv = styled.div`
    display: flex;
    justify-content: center;
    margin: 20px auto;
    width: 80%;
`;

const SearchInput = styled.input`
    width: 100%;
    padding: 12px 16px;
    border: 1px solid #29496E;
    border-radius: 8px;
    font-size: 16px;
    font-family: Verdana;
    background-color: #E0E8F5;
    color: #29496E;
`;

export default function SearchBar({search, onSearch}:{search: string; onSearch: (value: string) => void}) {
    return (
        <SearchDiv>
            <SearchInput
                type="text"
                placeholder="Search hobbies..."
                value={search}
                onChange={(e) => onSearch(e.target.value)}
            />
        </SearchDiv>
    );
}