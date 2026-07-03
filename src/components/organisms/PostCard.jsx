import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { BlogContext } from "../../context/BlogContext";

export default function PostCard({ post }) {
    const tags = Array.isArray(post.tags)
        ? post.tags
        : post.tags
            ? post.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
            : [];

    const { deletePost } = useContext(BlogContext);
    const [isDeleting, setIsDeleting] = useState(false);
    const handleDelete = async () => {
        const confirmed = window.confirm(
            "Bạn có chắc muốn xoá bài viết này không?"
        );

        if (!confirmed) return;

        setIsDeleting(true);
        await deletePost(post.id);
        setIsDeleting(false);
    };

    return (
        <article>
            <h2>{post.title}</h2>

            <p>{post.summary}</p>

            <p>
                Tác giả: {post.author} - Ngày tạo:{" "}
                {new Date(post.createdAt).toLocaleDateString("vi-VN")}
            </p>

            {tags.length > 0 && (
                <div>
                    {tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                    ))}
                </div>
            )}
            <button onClick={handleDelete} disabled={isDeleting}>
                {isDeleting ? "Đang xoá..." : "Delete"}
            </button>
        </article>
    );
}