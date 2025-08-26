import React from 'react'

export const Comments = ({ comments }) => {
    console.log("comments", comments[0]);
    return (
        <>
            <div>
                <h2>Comments</h2>
                <ul>
                    {comments.map(comment => 
                        <li key={comment.id}>
                            <h6>{comment.name}</h6>
                            <strong>{comment.email}</strong>
                            <p>{comment.body}</p>
                        </li>
                    )}
                </ul>
            </div>
        </>
    );
};
