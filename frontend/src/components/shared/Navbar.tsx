import { NavLink } from "react-router-dom";
import { navbarLinks } from "../../constants/links";
import { HiOutlineSearch } from "react-icons/hi";

export const Navbar = () => {
    return (
        <header className="bg-white text-black py-4 flex items-center justify-between px-5 border-b border-slate-200 lg:px-12">

            <nav>
                {
                    navbarLinks.map(link => (
                        <NavLink
                            key={link.id}
                            to={link.href}
                            className={({isActive}) => `${isActive ? 'text-cyan-500' : '' }`}
                        >
                            {link.title}
                        </NavLink>
                    ))
                }
            </nav>

            <div className="flex gap-5 items-center">
                <button>
                    <HiOutlineSearch size={25} />
                </button>

                <div className="relative">
                    
                </div>
            </div>

        </header>
    )
};