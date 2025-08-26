import React, { useEffect } from 'react'
import { Posts } from "./Posts";
import { Comments } from "./Comments";

export const Effect = () => {
    // separacion de responsabilidadas para cada efecto secundario, la mayoría de desarrolladores 
    // solo usarian un useEffect
    /* En métodos como componentDidMount, por ejemplo, era necesario incluir cualquier acción que
     queramos realizar después de que se montara nuestro componente. No puede dividir sus efectos
    secundarios en varios métodos – cada método del ciclo de vida en las clases se puede usar una
    vez y solo una vez. */

    const [posts, setPosts] = React.useState([]);
    useEffect(() => {
        // fetching post data   
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((res) =>res.json())
            .then((data) => setPosts(data)); 
    }, [])

    const [comments, setComments] = React.useState([]);
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/comments")
        .then((res) => res.json())
        .then((data) => {
            setComments(data)
        });
    }, [])
    /* 
    Esto significa que podemos poner el hook useState con el hook useEffect con el que está 
    relacionado. Esto ayuda a organizar nuestro código mucho mejor y a comprender mejor lo 
    que está haciendo de un vistazo.
     */
    

    return (
        <>
            <div>
                <Posts posts={posts} comments={comments}/>
            </div>
        </>
    )
}
