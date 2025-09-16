
import { Instagram ,Twitter,Github,Linkedin} from "lucide-react";
import b1 from "../b1.jpg";
const Leftbar=()=>
{
    return(
<div className="left-sidebar">
          <div className="card1">
            <img src={b1} alt="Profile" className="profile-pic" />
            <h2>Rukhma Azam Dar</h2>
            <p>Front-End Developer</p>

            <div className="social-icons">
              <Instagram size={20} />
              <Twitter size={20} />
              <Github size={20} />
              <Linkedin size={20} />
            </div>

            <div className="info">
              <div><span>Age:</span> <span>24</span></div>
              <div><span>Residence:</span> <span>BD</span></div>
              <div><span>Freelance:</span> <span style={{ color: 'green' }}>Available</span></div>
              <div><span>Address:</span> <span>Dhaka, Bangladesh</span></div>
            </div>

            <div className="section">
              <h3>Languages</h3>
              <div className="lang"><span>Kangu</span> <div className="bar"><div className="bar-fill" style={{ width: '100%' }}></div></div> <span>100%</span></div>
              <div className="lang"><span>English</span> <div className="bar"><div className="bar-fill" style={{ width: '80%' }}></div></div> <span>80%</span></div>
              <div className="lang"><span>Spanish</span> <div className="bar"><div className="bar-fill" style={{ width: '60%' }}></div></div> <span>60%</span></div>
            </div>

            <div className="section">
              <h3>Skills</h3>
              <div className="skill"><span>HTML</span> <div className="bar"><div className="bar-fill" style={{ width: '90%' }}></div></div> <span>90%</span></div>
              <div className="skill"><span>CSS</span> <div className="bar"><div className="bar-fill" style={{ width: '80%' }}></div></div> <span>80%</span></div>
              <div className="skill"><span>JS</span> <div className="bar"><div className="bar-fill" style={{ width: '70%' }}></div></div> <span>70%</span></div>
              <div className="skill"><span>PHP</span> <div className="bar"><div className="bar-fill" style={{ width: '60%' }}></div></div> <span>60%</span></div>
              <div className="skill"><span>WordPress</span> <div className="bar"><div className="bar-fill" style={{ width: '50%' }}></div></div> <span>50%</span></div>
            </div>

            <button className="cv-btn">DOWNLOAD CV</button>
          </div>
        </div>
    )
}
export default Leftbar;