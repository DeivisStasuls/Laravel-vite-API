import { Outlet } from "react-router-dom";

export default function Layout(){
    return (
        
        <>
            <headers>
                <nav>
                    <Link to="?" className="nav-link">Home</Link>
                </nav>
            </headers>

            <main>
                <Outlet />
            </main>
        </>
    );
}