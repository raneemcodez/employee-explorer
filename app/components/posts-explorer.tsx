"use client";

import { useState } from "react";
import { ApiError } from "../lib/api-error";

type Post = {
    id: number;
    title: string;
    body: string;
};

type DemoScenario = "success" | "slow" | "http-error" | "empty";

export default function PostsExplorer() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [scenario, setScenario] = useState<DemoScenario>("success");
    const [hasLoaded, setHasLoaded] = useState(false);

    const fetchPosts = async () => {
        setLoading(true);
        setError(null);
        setPosts([]);
        setHasLoaded(false);

        try {
            let response: Response;

            if (scenario === "http-error") {
                response = new Response(JSON.stringify({ message: "Service unavailable" }), {
                    status: 503,
                    headers: { "Content-Type": "application/json" },
                });
            } else if (scenario === "empty") {
                response = new Response(JSON.stringify([]), {
                    status: 200,
                    headers: { "Content-Type": "application/json" },
                });
            } else {
                if (scenario === "slow") {
                    await new Promise((resolve) => setTimeout(resolve, 3000));
                }

                response = await fetch("https://jsonplaceholder.typicode.com/posts?userId=1");
            }

            if (!response.ok) {
                throw new ApiError("Failed to fetch posts", response.status);
            }

            const data: Post[] = await response.json();
            setPosts(data);
            setHasLoaded(true);
        } catch (error: unknown) {
            if (error instanceof ApiError) {
                setError(`API Error (${error.status}): ${error.message}`);
            } else {
                setError("Something went wrong. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <section>
            <h2>Posts Explorer</h2>

            <div>
                <label htmlFor="scenario">Demo Scenario:</label>

                <select
                    id="scenario"
                    value={scenario}
                    onChange={(event) => setScenario(event.target.value as DemoScenario)}
                >
                    <option value="success">Success (Real API)</option>
                    <option value="slow">Slow (Real API + Delay)</option>
                    <option value="http-error">HTTP Error (Simulated 503)</option>
                    <option value="empty">Empty (Simulated Empty Response)</option>
                </select>

                <p>
                    HTTP Error and Empty are simulated demo scenarios. They do not
                    represent responses returned by JSONPlaceholder.
                </p>
            </div>

            <button
                onClick={fetchPosts}
                disabled={loading}
                className="focus:outline-4 focus:outline-[#D97757] focus:outline-offset-4"
            >
                {loading ? "Loading..." : error ? "Retry" : "Fetch Posts"}
            </button>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                    </li>
                ))}
            </ul>

            {hasLoaded && posts.length === 0 && <p>No posts found.</p>}
        </section>
    );
}