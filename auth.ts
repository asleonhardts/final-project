//The Entire file is responsible by: Vicky

//this file is used to set up Auth.js with GitHub as the OAuth provider
import NextAuth from "next-auth";
import GitHub from "@auth/core/providers/github";

export const {handlers, auth} = NextAuth({
    providers: [GitHub],
})