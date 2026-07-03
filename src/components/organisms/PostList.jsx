import PostCard from "./PostCard";

export default function PostList({ posts }) {
  return (
    <section>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </section>
  );
}