import React, { useContext, useState } from 'react'
import { UserContext } from '../../context/UserContext';
import Navbar from './Navbar';
import SideMenu from './SideMenu';

const DashboardLayout = ({children, activeMenu}) => {
    const {user} = useContext(UserContext);
    const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className=''>
        <Navbar activeMenu={activeMenu} onMenuClick={() => setSidebarOpen(!sidebarOpen)}/>
        {user && (
            <div className='flex'>
                <div className={`${!sidebarOpen ? 'hidden' : ''} max-[1080px]:hidden`}>
                    <SideMenu activeMenu={activeMenu}/>
                </div>

                <div className='grow mx-5'>{children}</div>
            </div>
        )}

    </div>
  )
}

export default DashboardLayout