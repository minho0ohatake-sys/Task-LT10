import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { BlogContext } from "../context/BlogContext";
import PostForm from "../components/organisms/PostForm";

export default function PostCreatePage() {
    const { createPost } = useContext(BlogContext);
    const navigate = useNavigate();

    const handleCreatePost = async (formData) => {
        const newPost = await createPost(formData);

        navigate(`/posts/${newPost.id}`);
    };

    return (
        <div>
            <h1>Tạo bài viết mới</h1>

            <PostForm
                initialValues={{
                    title: "",
                    slug: "",
                    excerpt: "",
                    content: "",
                    tags: "",
                    status: "draft",
                }}
                onSubmit={handleCreatePost}
                submitLabel="Tạo bài viết"
            />
        </div>
    );
}