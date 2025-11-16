import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import './App.css'

interface Post {
    id: string
    title: string
    content: string
}

function App() {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')

    const queryClient = useQueryClient()

    // Fetch posts
    const { data: posts, isLoading, error } = useQuery<Post[]>({
        queryKey: ['posts'],
        queryFn: async () => {
            const response = await axios.get('http://localhost:3001/posts')
            return response.data
        }
    })

    // Create post mutation
    const createPostMutation = useMutation({
        mutationFn: async (newPost: Omit<Post, 'id'>) => {
            const response = await axios.post('http://localhost:3001/posts', newPost)
            return response.data
        },
        onSuccess: () => {
            // Invalidate and refetch
            queryClient.invalidateQueries({ queryKey: ['posts'] })
        }
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (title && content) {
            createPostMutation.mutate({ title, content })
            setTitle('')
            setContent('')
        }
    }

    if (isLoading) return <div>Loading...</div>
    if (error) return <div>An error occurred: {(error as Error).message}</div>

    return (
        <div className="app">
            <h1>TanStack Query Example</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        type="text"
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <textarea
                        placeholder="Content"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" disabled={createPostMutation.isPending ?? false}>
                    {createPostMutation.isPending ?? false ? 'Adding...' : 'Add Post'}
                </button>
            </form>

            <div className="posts">
                <h2>Posts</h2>
                {posts?.map((post) => (
                    <div key={post.id} className="post">
                        <h3>{post.title}</h3>
                        <p>{post.content}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default App