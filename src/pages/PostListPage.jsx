import { useContext, useEffect } from "react";
import { BlogContext } from "../context/BlogContext";
import PostCard from "../components/organisms/PostCard";
import usePageTitle from "../hooks/usePageTitle";

export default function PostListPage() {
    usePageTitle("Danh sách bài viết");
    const { state, loadPosts } = useContext(BlogContext);

    useEffect(() => {
        loadPosts();
    }, []);

    if (state.isLoadingList) {
        return <p>Đang tải danh sách bài viết...</p>;
    }

    if (state.listError) {
        return <p>{state.listError}</p>;
    }

    return (
        <section>
            <h1>Danh sách bài viết</h1>

            {state.posts.length === 0 ? (
                <p>Chưa có bài viết nào.</p>
            ) : (
                <div>
                    {state.posts.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
            )}
        </section>
    );
}