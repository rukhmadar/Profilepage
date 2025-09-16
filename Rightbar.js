
import { Moon, Earth, Mail, Download, Camera, PenBoxIcon } from "lucide-react";
const Rightbar = () => {
  return (
    <div className="right-sidebar">
      <button className="nav-btn theme-btn">
        <Moon size={20} />
      </button>

      <div className="icon-container">
        <a href="#" className="nav-btn icon-btn"><Earth size={20} /></a>
        <a href="#" className="nav-btn icon-btn"><Mail size={20} /></a>
        <a href="#" className="nav-btn icon-btn"><Download size={20} /></a>
        <a href="#" className="nav-btn icon-btn"><Camera size={20} /></a>
        <a href="#" className="nav-btn icon-btn"><PenBoxIcon size={20} /></a>
        <a href="#" className="nav-btn icon-btn"><Mail size={20} /></a>
      </div>
    </div>
  )
}
export default Rightbar;