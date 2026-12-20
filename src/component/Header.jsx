import TopHeader from "./Top-Header";
import MainHeader from "./Main-Header";
function Header() {
    return (
        <div className="sticky top-0 z-10 w-full h-full header" id="header">
            <TopHeader />
            <MainHeader />
        </div>
    )
}
export default Header;