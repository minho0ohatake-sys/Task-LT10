import { Outlet } from "react-router-dom";
import SiteHeader from "../organisms/SiteHeader";
import SiteFooter from "../organisms/SiteFooter";

export default function BlogLayout({ children }) {
    return (
        <>
            <SiteHeader />

            <main>
                {children || <Outlet />}
            </main>

            <SiteFooter />
        </>
    );
}