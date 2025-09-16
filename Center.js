

import b1 from "../b1.jpg";

const Center = ({ data }) => {
  return (
    <div className="center-content">
      <div className="content">
        <div className="left">
          <h1>I'm Rukhma Azam Dar</h1>
          <h2>Front-end Developer</h2>
          <p>
            A Front-End Developer is a software engineer who specializes in building the visual and interactive parts of a website or web application that users directly interact with.
          </p>
          <a href="#" className="btn">
            HIRE ME
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <div className="right">
          <img src={b1} alt="Rukhma Azam Dar" />
        </div>
      </div>

      <div className="container">
        <h3>My Services</h3>
        <p className="header-text">
          A Front-End Developer is a software engineer who specializes in building the visual and interactive parts of a web
        </p>

        <div className="services-grid">
          {data.map((item) => (
            <div key={item.id} className="service-card">
              <div className="service-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <div className="footer-bar">
          Price Plan
        </div>
      </div>
    </div>
  );
};

export default Center;