import { useEffect, useState } from "react";
import { Button } from "../atoms";
import { FormField } from "../molecules";

const emptyForm = {
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    tags: "",
    status: "draft",
};

export default function PostForm({
    initialValues = emptyForm,
    onSubmit,
    submitLabel = "Lưu bài viết",
}) {
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        setForm({
            title: initialValues.title || "",
            slug: initialValues.slug || "",
            excerpt: initialValues.excerpt || initialValues.summary || "",
            content: initialValues.content || "",
            tags: Array.isArray(initialValues.tags)
                ? initialValues.tags.join(", ")
                : initialValues.tags || "",
            status: initialValues.status || "draft",
        });
    }, [initialValues]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const validateForm = () => {
        const nextErrors = {};

        if (!form.title.trim()) {
            nextErrors.title = "Vui lòng nhập tiêu đề";
        }

        if (!form.content.trim()) {
            nextErrors.content = "Vui lòng nhập nội dung";
        }

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!validateForm()) return;

        onSubmit(form);
    };

    return (
        <form onSubmit={handleSubmit} className="post-form">
            <FormField
                label="Tiêu đề"
                name="title"
                value={form.title}
                onChange={handleChange}
                error={errors.title}
            />

            <FormField
                label="Slug"
                name="slug"
                value={form.slug}
                onChange={handleChange}
            />

            <FormField
                label="Tóm tắt"
                name="excerpt"
                value={form.excerpt}
                onChange={handleChange}
                as="textarea"
            />

            <FormField
                label="Nội dung"
                name="content"
                value={form.content}
                onChange={handleChange}
                error={errors.content}
                as="textarea"
            />

            <FormField
                label="Tags"
                name="tags"
                value={form.tags}
                onChange={handleChange}
                placeholder="react, javascript, frontend"
            />

            <div className="form-field">
                <label htmlFor="status">Trạng thái</label>
                <select
                    id="status"
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                </select>
            </div>

            <Button type="submit">{submitLabel}</Button>
        </form>
    );
}