import { Routes, Route } from "react-router-dom";

import BlogLayout from "./components/templates/BlogLayout";
import RequireAuth from "./components/RequireAuth";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import PostListPage from "./pages/PostListPage";
import PostDetailPage from "./pages/PostDetailPage";
import AboutPage from "./pages/AboutPage";
import PostCreatePage from "./pages/PostCreatePage";
import PostEditPage from "./pages/PostEditPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<BlogLayout />}>
                <Route index element={<HomePage />} />
                <Route path="posts" element={<PostListPage />} />
                <Route path="posts/:postId" element={<PostDetailPage />} />
                <Route path="about" element={<AboutPage />} />

                <Route path="login" element={<LoginPage />} />

                <Route
                    path="admin/posts/new"
                    element={
                        <RequireAuth>
                            <PostCreatePage />
                        </RequireAuth>
                    }
                />

                <Route
                    path="admin/posts/:postId/edit"
                    element={
                        <RequireAuth>
                            <PostEditPage />
                        </RequireAuth>
                    }
                />

                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}