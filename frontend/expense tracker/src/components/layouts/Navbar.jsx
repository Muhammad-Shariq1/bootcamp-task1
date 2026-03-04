import React, { useContext, useState } from 'react'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import SideMenu from './SideMenu';
import { UserContext } from '../../context/UserContext';

const Navbar = ({ activeMenu }) => {
    const [openSideMenu, setOpenSideMenu] = useState(false);
    const { user, updateUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        updateUser(null);
        navigate("/login");
    }

    return (
        <nav className='flex items-center justify-between bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-50 shadow-sm'>
            <div className="flex items-center gap-4">
                <button className='block lg:hidden text-text-bold hover:bg-slate-50 p-2 rounded-lg transition-colors cursor-pointer' onClick={() => {
                    setOpenSideMenu(!openSideMenu);
                }}>
                    {openSideMenu ? (<HiOutlineX className='text-2xl' />) : (<HiOutlineMenu className='text-2xl' />)}
                </button>

                <h2 className='text-xl font-bold text-primary flex items-center gap-2'>
                    <span className="bg-primary text-white p-1.5 rounded-lg">ET</span>
                    <span className="hidden sm:block text-text-bold">Expense Tracker</span>
                </h2>
            </div>

            <div className="flex items-center gap-4">
                {user && (
                    <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-bold text-text-bold">{user.fullName || user.username}</p>
                            <p className="text-xs text-text-muted">{user.email}</p>
                        </div>
                        <img 
                            src={user.profileImageUrl || `https://ui-avatars.com/api/?name=${user.fullName || user.username}`} 
                            alt="avatar" 
                            className="w-10 h-10 rounded-full border-2 border-primary/20 object-cover"
                        />
                         <button 
                            onClick={handleLogout}
                            className="text-xs font-medium text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg border border-red-100 transition-all cursor-pointer ml-2"
                        >
                            Logout
                        </button>
                    </div>
                )}
            </div>

            {/* Mobile Sidebar */}
            <div className={`fixed top-0 left-0 h-full w-64 bg-white z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${openSideMenu ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                    <h2 className='text-lg font-bold text-primary'>Menu</h2>
                    <button onClick={() => setOpenSideMenu(false)}><HiOutlineX size={24}/></button>
                </div>
                <SideMenu activeMenu={activeMenu} />
            </div>

            {openSideMenu && (
                <div 
                    className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setOpenSideMenu(false)}
                />
            )}

        </nav>
    )
}

export default Navbar