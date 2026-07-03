import { Tag } from "../atoms";

export default function TagList({ tags }) {
    const tagList = Array.isArray(tags)
        ? tags
        : tags
        ? tags.split(",").map((tag) => tag.trim()).filter(Boolean)
        : [];

    if (tagList.length === 0) return null;

    return (
        <div className="tag-list">
            {tagList.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
            ))}
        </div>
    );
}