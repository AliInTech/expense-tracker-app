import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav className="sticky top-0 bg-white/80 backdrop-blur-md border-b px-8 py-4 flex justify-between items-center z-50">
            <h1 className="text-xl font-bold text-blue-600">SpendWise</h1>
            {user && (
                <div className="flex items-center gap-6">
                    <span className="font-medium text-gray-700">Hello, {user.name}</span>
                    <button onClick={logout} className="bg-gray-900 text-white px-5 py-2 rounded-full text-sm font-semibold">
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
};
export default Navbar;