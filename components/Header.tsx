// Made by Alejandra Leonhardt
// Header.tsx
// Includes title, subtitle, navigation menu, and styling!

// Used throughout the entire website (both home page and browse page)

import Link from "next/link";
import styled from "styled-components";
import { Suspense } from "react";
import { auth } from "@/auth";
import AuthButton from "./AuthButton";

const StyledH2 = styled.h2`
    margin: 0;
    padding: 1%;
    font-size: calc(20px + 1vw);
`;

const StyledH4 = styled.h4`
    margin: 2% 0 0;
    font-size: calc(10px + 0.5vw);
    font-weight: normal;
    padding-left: 5%;
`;

const TitleBox = styled.div`
    display: flex;
    flex-direction: column;
`;

const StyledHeader = styled.header`
    background-color: #1E3552;
    margin-bottom: 2%;
    padding: 12px 5%;
    border-bottom: #172D47 solid 2px;
    color: #DCE7F7;
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const RightSide = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
`;

const StyledNav = styled.nav`
    display: flex;
    align-items: center;
    gap: 10px;

    @media (max-width: 900px) {
        flex-wrap: wrap;
        justify-content: center;
    }
`;

const StyledLink = styled(Link)`
    color: #DCE7F7;
    text-decoration: none;
    font-weight: bold;
    padding: 8px 12px;
    border-radius: 6px;

    &:hover {
        background-color: #29496E;
    }
`;

// AuthBar was made by Vicky
// auth() checks on the server who is logged in, then we pass their name to AuthButton
// it is a separate async function wrapped in Suspense, so the rest of the page doesn't have to wait for the login check
async function AuthBar() {
    const session = await auth();
    return <AuthButton name={session?.user?.name} />;
}

export default function Header() {
    return (
        <StyledHeader>
            <TitleBox>
                <StyledH2>SideQuest</StyledH2>
                <StyledH4>Hobby Forum</StyledH4>
            </TitleBox>

            <RightSide>
                {/* Navigation Menu */}
                <StyledNav>
                    <StyledLink href="/">
                        Home
                    </StyledLink>
                    <StyledLink href="/browse">
                        Browse
                    </StyledLink>
                </StyledNav>
                {/* Message while confirming authorization; Suspense was added by Vicky */}
                <Suspense fallback={<p>Checking login...</p>}>
                    <AuthBar />
                </Suspense>
            </RightSide>

        </StyledHeader>
    );
}