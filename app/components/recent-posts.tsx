import { connection } from "next/server";

type Post = {
    id: number;
    title: string;
    body: string;
};

export default async function RecentPosts() {
    await connection();

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?userId=1"
    );

    if (!response.ok) {
        throw new Error("Failed to fetch posts");
    }

    const posts: Post[] = await response.json();

    const recentPosts = posts.slice(0, 3);

    return (
        <section>
            <h2>Recent Posts</h2>

            <ul>
                {recentPosts.map((post) => (
                    <li key={post.id}>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}