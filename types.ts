//The Entire file is responsible by: Vicky

//this file defines what one hobby post would look like
export type HobbyProps={
    //mongodb will automatically generate an id for each data, and we will need this id to
    //later locate the post we want to operate
    id: string,
    author: string,
    hobby: string,
    tag: string,
    title: string,
    text: string,
    //the email of the person who posted, used to check if the current user is the author before deleting
    authorEmail: string,
}