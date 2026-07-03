import usePageTitle from "../hooks/usePageTitle";

export default function HomePage() {
    usePageTitle("Trang chủ");

    return (
        <section>
            <h2>Home Page</h2>
            <p>Trang chủ của Blog App.</p>
        </section>
    );
}