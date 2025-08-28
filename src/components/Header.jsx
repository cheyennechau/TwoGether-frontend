const Header = () => {
    
    return (
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-light-pink/20 p-4">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-[charcoal">TwoGether</h1>
                <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-pink rounded-full animate-pulse"></div>
                    <span className="text-sm text-charcoal/70">Connected</span>
                </div>
            </div>
        </div>
    );
};

export default Header;