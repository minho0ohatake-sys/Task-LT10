import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";

// chạy trực tiếp thêm /posts/12 để test
export default function PostDetailPage() {
    const { postId } = useParams();

    const [post, setPost] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    usePageTitle(post?.title || "Chi tiết bài viết");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [postId]);

    useEffect(() => {
        async function fetchPostById() {
            try {
                setIsLoading(true);
                setError(null);

                const response = await fetch(
                    `https://post365-api.onschoolbootcamp.edu.vn/posts/${postId}`
                );

                if (response.status === 404) {
                    throw new Error("Bài viết không tồn tại");
                }

                if (!response.ok) {
                    throw new Error("Không thể tải chi tiết bài viết");
                }

                const data = await response.json();

                if (!data) {
                    throw new Error("Bài viết không tồn tại");
                }

                setPost(data);
            } catch (error) {
                setError(error.message);
                setPost(null);
            } finally {
                setIsLoading(false);
            }
        }

        fetchPostById();
    }, [postId]);

    if (isLoading) {
        return <p>Đang tải bài viết...</p>;
    }

    if (error || !post) {
        return (
            <div>
                <h2>{error || "Bài viết không tồn tại"}</h2>
                <Link to="/posts">← Quay lại danh sách bài viết</Link>
            </div>
        );
    }

    const tags = Array.isArray(post.tags)
        ? post.tags
        : post.tags
          ? post.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
          : [];

    return (
        <article>
            <Link to="/posts">← Quay lại danh sách bài viết</Link>

            <h1>{post.title}</h1>

            <p>
                Tác giả: <strong>{post.author}</strong>
            </p>

            <p>
                Ngày tạo:{" "}
                {post.createdAt
                    ? new Date(post.createdAt).toLocaleDateString("vi-VN")
                    : "Chưa có ngày tạo"}
            </p>

            {tags.length > 0 && (
                <div>
                    {tags.map((tag) => (
                        <span key={tag}>#{tag} </span>
                    ))}
                </div>
            )}

            <p>{post.content}</p>
        </article>
    );
}