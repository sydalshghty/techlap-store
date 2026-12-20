import { FaWhatsapp } from "react-icons/fa";
function WhatsappBtn() {
    return (
        <a href="#" className={`fixed flex items-center justify-center bg-[#25D366] cursor-pointer w-12 h-12 lg:w-14 lg:h-14 bottom-32 right-5 z-40 rounded-full animate-bounce`}>
            <FaWhatsapp className="text-white" size={28} />
        </a>
    )
}
export default WhatsappBtn;