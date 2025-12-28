import React from "react";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import "./Member.css";
function Member({ name, title, image, twitter, linkedin, instagram }) {
    return (
        <>
            <div className="member-card">
                <img src={image} alt={name} className="member-img" />
                <h3>{name}</h3>
                <p>{title}</p>

                <div className="social-links">
                    <a href={twitter} target="_blank" rel="noopener noreferrer">
                        <TwitterIcon sx={{ color: "#1DA1F2" }} />
                    </a>

                    <a href={linkedin} target="_blank" rel="noopener noreferrer">
                        <LinkedInIcon sx={{ color: "#0077B5" }} />
                    </a>

                    <a href={instagram} target="_blank" rel="noopener noreferrer">
                        <InstagramIcon sx={{ color: "#E4405F" }} />
                    </a>
                </div>
            </div>
        </>
    );
}

export default Member;