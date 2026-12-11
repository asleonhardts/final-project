import React, {ReactNode} from "react";
import "./global.css";

export default function RootLayout(
    { children,}:
        Readonly<{ children: React.ReactNode; }>
    ) {
    return (
        <html lang="en">
            <head>
                <title>SideQuest</title>
            </head>
            <body>
            {children}
            </body>
        </html>
    );
}