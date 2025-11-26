import Footer from "@/shared/footer/Footer";
import Navbar from "@/shared/navbar/Navbar";
import { Home, ShoppingBag, Clock, MapPin, CreditCard, Lock, LogOut, Menu, X } from "lucide-react";
import { Outlet, ScrollRestoration, useLocation, Link } from "react-router-dom";
import { useState } from "react";

const ClientDashboardLayout = () => {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Navigation items for sidebar
    const navItems = [
        { path: "/dashboard", label: "Personal Information", icon: Home },
        { path: "/dashboard/my-orders", label: "My Orders", icon: ShoppingBag },
        { path: "/dashboard/orders-history", label: "Order History", icon: Clock },
        { path: "/dashboard/manage-address", label: "Manage Address", icon: MapPin },
        { path: "/dashboard/payment-method", label: "Payment Method", icon: CreditCard },
        { path: "/dashboard/password-manager", label: "Password Manager", icon: Lock },
    ];

    // Function to get breadcrumb text based on current path
    const getBreadcrumbText = () => {
        const path = location.pathname;
        const item = navItems.find(item => item.path === path);
        return item ? item.label : "Dashboard";
    };

    const isActive = (path) => location.pathname === path;

    const handleLinkClick = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <div>
            <Navbar />
            <div className="section-padding-x flex flex-col gap-8 md:gap-12 lg:gap-[120px]">
                <ScrollRestoration />

                {/* Breadcrumb */}
                <div className="pt-4 md:pt-0">
                    <div className='flex items-center gap-2 p-3 md:p-5 rounded-xl md:rounded-2xl bg-[#F0F1F1] text-xs sm:text-sm md:text-base'>
                        <Home className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
                        <span className="hidden sm:inline">|</span>
                        <p className="font-bold truncate">My Account</p>
                        <span className="hidden sm:inline">|</span>
                        <p className="font-bold truncate">{getBreadcrumbText()}</p>
                    </div>
                </div>

                {/* Mobile Menu Toggle Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="lg:hidden flex items-center gap-2 px-4 py-3 bg-purple-600 text-white rounded-xl font-semibold shadow-md hover:bg-purple-700 transition-colors"
                >
                    {isMobileMenuOpen ? (
                        <>
                            <X className="w-5 h-5" />
                            <span>Close Menu</span>
                        </>
                    ) : (
                        <>
                            <Menu className="w-5 h-5" />
                            <span>Navigation Menu</span>
                        </>
                    )}
                </button>

                {/* Main Layout Grid */}
                <div className='grid gap-6 md:gap-4 lg:gap-6 xlg:gap-10 lg:grid-cols-4'>
                    {/* Sidebar Navigation */}
                    <div className={`
                        lg:col-span-1 
                        ${isMobileMenuOpen ? 'block' : 'hidden'} 
                        lg:block
                    `}>
                        <div className="lg:sticky lg:top-4">
                            <nav className="flex flex-col">
                                {navItems.map((item, index) => {
                                    const Icon = item.icon;
                                    const active = isActive(item.path);

                                    return (
                                        <Link
                                            key={item.path}
                                            to={item.path}
                                            onClick={handleLinkClick}
                                            className={`
                                                flex items-center gap-3 px-4 py-4 md:px-6 md:py-5 my-1 md:my-2 shadow-md font-semibold rounded-lg md:rounded-xl text-sm md:text-md xlg:text-lg transition-all
                                                ${active
                                                    ? 'bg-purple-50 text-purple-600 border-l-4 border-purple-600'
                                                    : 'text-gray-700 hover:bg-gray-50 border-l-4 border-transparent hover:border-gray-300'
                                                }
                                                ${index !== navItems.length - 1 ? 'border-b border-gray-100' : ''}
                                            `}
                                        >
                                            <Icon className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
                                            <span className="truncate">{item.label}</span>
                                        </Link>
                                    );
                                })}

                                {/* Logout Button */}
                                <button
                                    onClick={() => {
                                        // Add your logout logic here
                                        console.log("Logout clicked");
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className="flex items-center gap-3 font-semibold shadow-md rounded-lg md:rounded-xl my-1 md:my-2 px-4 py-4 md:px-6 md:py-5 text-sm md:text-md xlg:text-lg text-gray-700 hover:bg-red-50 hover:text-red-600 border-l-4 border-transparent hover:border-red-600 transition-all border-t border-gray-100"
                                >
                                    <LogOut className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
                                    <span>Logout</span>
                                </button>
                            </nav>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="lg:col-span-3">
                        <Outlet />
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default ClientDashboardLayout;