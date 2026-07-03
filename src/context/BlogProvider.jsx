import { useReducer } from "react";
import { BlogContext } from "./BlogContext";

/*
API đang dùng field summary, còn đề bài yêu cầu excerpt,
nên em map excerpt sang summary để gửi lên API.
*/

const initialState = {
    posts: [],
    isLoadingList: false,
    listError: null,

    currentPost: null,
    isLoadingDetail: false,
    detailError: null,
};

const FETCH_POSTS_START = "FETCH_POSTS_START";
const FETCH_POSTS_SUCCESS = "FETCH_POSTS_SUCCESS";
const FETCH_POSTS_FAILURE = "FETCH_POSTS_FAILURE";

const FETCH_POST_DETAIL_START = "FETCH_POST_DETAIL_START";
const FETCH_POST_DETAIL_SUCCESS = "FETCH_POST_DETAIL_SUCCESS";
const FETCH_POST_DETAIL_FAILURE = "FETCH_POST_DETAIL_FAILURE";

const DELETE_POST = "DELETE_POST";

function blogReducer(state, action) {
    switch (action.type) {
        case FETCH_POSTS_START:
            return {
                ...state,
                isLoadingList: true,
                listError: null,
            };

        case FETCH_POSTS_SUCCESS:
            return {
                ...state,
                isLoadingList: false,
                posts: action.payload,
            };

        case FETCH_POSTS_FAILURE:
            return {
                ...state,
                isLoadingList: false,
                listError: action.payload,
            };

        case FETCH_POST_DETAIL_START:
            return {
                ...state,
                isLoadingDetail: true,
                detailError: null,
                currentPost: null,
            };

        case FETCH_POST_DETAIL_SUCCESS:
            return {
                ...state,
                isLoadingDetail: false,
                currentPost: action.payload,
            };

        case FETCH_POST_DETAIL_FAILURE:
            return {
                ...state,
                isLoadingDetail: false,
                detailError: action.payload,
            };

        case DELETE_POST:
            return {
                ...state,
                posts: state.posts.filter(
                    (post) => post.id !== action.payload
                ),
            };

        default:
            return state;
    }
}

export function BlogProvider({ children }) {
    const [state, dispatch] = useReducer(blogReducer, initialState);

    const API_URL = "https://post365-api.onschoolbootcamp.edu.vn/posts";

    //tạo hàm tự tạo Slug để thuân tiện việc test 
    const createSlug = (text) => {
        return text
            .toLowerCase()
            .trim()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-");
    };

    const createPost = async (formData) => {
        const payload = {
            title: formData.title,
            slug: formData.slug || createSlug(formData.title),
            author: formData.author || "Minh",
            summary: formData.excerpt,
            content: formData.content,
            tags: formData.tags,
            status: formData.status || "draft",
        };

        console.log("CREATE PAYLOAD:", payload);

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        const data = await response.json().catch(() => null);

        if (!response.ok) {
            console.log("CREATE ERROR:", data);
            throw new Error(data?.message || "Tạo bài viết thất bại");
        }

        return data;
    };

    const updatePost = async (id, formData) => {
        const payload = {
            title: formData.title,
            slug: formData.slug || createSlug(formData.title),
            author: formData.author || "Minh",
            summary: formData.excerpt,
            content: formData.content,
            tags: formData.tags,
            status: formData.status || "draft",
        };

        const response = await fetch(`${API_URL}/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            throw new Error("Cập nhật bài viết thất bại");
        }

        return response.json();
    };

    const deletePost = async (id) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error("Xoá bài viết thất bại");
            }

            dispatch({
                type: DELETE_POST,
                payload: id,
            });

            return true;
        } catch (error) {
            console.error(error);
            alert(error.message);
            return false;
        }
    };

    async function loadPosts() {
        dispatch({ type: FETCH_POSTS_START });

        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Không thể tải danh sách bài viết");
            }

            const data = await response.json();

            dispatch({
                type: FETCH_POSTS_SUCCESS,
                payload: data,
            });
        } catch (error) {
            dispatch({
                type: FETCH_POSTS_FAILURE,
                payload: error.message,
            });
        }
    }

    async function loadPostById(id) {
        dispatch({ type: FETCH_POST_DETAIL_START });

        try {
            const response = await fetch(`${API_URL}/${id}`);

            if (!response.ok) {
                throw new Error("Bài viết không tồn tại");
            }

            const data = await response.json();

            if (!data) {
                throw new Error("Bài viết không tồn tại");
            }

            dispatch({
                type: FETCH_POST_DETAIL_SUCCESS,
                payload: data,
            });
        } catch (error) {
            dispatch({
                type: FETCH_POST_DETAIL_FAILURE,
                payload: error.message,
            });
        }
    }

    return (
        <BlogContext.Provider
            value={{
                state,
                loadPosts,
                loadPostById,
                createPost,
                updatePost,
                deletePost,
            }}
        >
            {children}
        </BlogContext.Provider>
    );
}