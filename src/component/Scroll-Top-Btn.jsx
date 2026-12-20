import { Link } from "react-scroll";
import { ArrowUp } from "lucide-react";
function ScrollTopBtn() {
    return (
        <Link to="hero-slider" duration={500} smooth={true} offset={-160} className={`fixed flex items-center justify-center bg-[--maincolor] cursor-pointer w-10 h-10 bottom-16 right-5 z-40`}>
            <ArrowUp className="text-white" size={25} />
        </Link>
    )
}
export default ScrollTopBtn;