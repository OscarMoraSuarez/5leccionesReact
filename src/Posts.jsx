import React from 'react'
export const Posts = ({ posts,comments }) => {
    
    return (
        <>
            <div>
                <h2>Posts</h2>
                <ul>
                    {posts.map((post, index) => 
                    <li key={index} style={{listStyle:"none"}}>
                        <h5>{post.title}</h5>
                        <p>{post.body}</p>
                        
                    </li>)}
                    <h3>Comment</h3>
                    {comments.map((comment, index) => 
                    <li key={index}>
                        
                        <p>{comment.body}</p>
                        
                    </li>)}
                    

                    
                </ul>

            </div>
        </>
    )
}
