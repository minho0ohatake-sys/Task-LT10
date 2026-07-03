import { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { BlogContext } from "../context/BlogContext";
import PostForm from "../components/organisms/PostForm";

export default function PostEditPage() {
  const { postId } = useParams();
  const navigate = useNavigate();

  const {
    state,
    loadPostById,
    updatePost,
  } = useContext(BlogContext);

  useEffect(() => {
    loadPostById(postId);
  }, [postId]);

  const handleUpdatePost = async (formData) => {
    await updatePost(postId, formData);

    navigate(`/posts/${postId}`);
  };

  if (state.isLoadingDetail) {
    return <p>Đang tải bài viết...</p>;
  }

  if (state.detailError) {
    return <p>{state.detailError}</p>;
  }

  if (!state.currentPost) {
    return <p>Không tìm thấy bài viết.</p>;
  }

  return (
    <div>
      <h1>Chỉnh sửa bài viết</h1>

      <PostForm
        initialValues={state.currentPost}
        onSubmit={handleUpdatePost}
        submitLabel="Cập nhật bài viết"
      />
    </div>
  );
}