export default function PostMeta({ author, createdAt }) {
    return (
        <p className="post-meta">
            Tác giả: {author || "Ẩn danh"} | Ngày tạo:{" "}
            {createdAt
                ? new Date(createdAt).toLocaleDateString("vi-VN")
                : "Chưa có"}
        </p>
    );
}