import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { userNavMenu } from '../constants/navMenus';

const UserLayout = () => {
  return (
    <>
      <Navbar menuItems={userNavMenu} />
      <div className='mt-10'>
        <Outlet />
      </div>
    </>
  );
};

export default UserLayout;