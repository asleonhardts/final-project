// Made by Alejandra Leonhardt
// Footer.tsx
// Includes credits and copyright
import styled from "styled-components";

const StyledFooter = styled.footer`
    background-color: #1E3552;
    color: #DCE7F7;
    border-top: 2px solid #172D47;
    padding: 15px;
    text-align: center;
    font-size: 13px;
    margin-top: 30px;
`;

export default function Footer() {
    return (
        <StyledFooter>
            &copy; 2026 SideQuest. Made by Alejandra, Gabby, and Vicky.
        </StyledFooter>
    );
}