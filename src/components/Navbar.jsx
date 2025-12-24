const Navbar = () => {
  return (
    <div className="h-16 bg-[#060503] flex items-center px-4 justify-between">
      <div className="logo p-2">
        <h1 className="text-xl font-extrabold">DVSY</h1>
      </div>
        <div className="nav-links flex space-x-4 text-sm">
            <a href="#" className="hover:underline font-bold bg-[#1F1F1F] p-2 rounded tracking-tighter text-[#787878]">DESIGNERS</a>
            <a href="#" className="hover:underline font-bold bg-[#1F1F1F] p-2 rounded tracking-tighter text-[#787878]">COLLABS</a>
            <a href="#" className="hover:underline font-bold bg-[#1F1F1F] p-2 rounded tracking-tighter text-[#787878]">EVENTS</a>
            <a href="#" className="hover:underline font-bold bg-[#1F1F1F] p-2 rounded tracking-tighter text-[#787878]">BLOG</a>
            <a href="#" className="hover:underline font-bold bg-[#1F1F1F] p-2 rounded tracking-tighter text-[#787878]">CARD</a>
            <a href="#" className="hover:underline font-bold bg-[#EB6E55] p-2 rounded tracking-tighter text-black">GET IN TOUCH</a>
        </div>
    </div>
  )
}

export default Navbar
