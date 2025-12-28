import React from "react";
import Member from "../Components/Member";
import hammadImg from "../images/hammad.jpg";
import aliImg from "../images/ali.jpg";
import saraImg from "../images/sara.jpg";
import saadImg from "../images/saad.jpg";
import sarfarazImg from "../images/sarfaraz.jpg";

function Team() {
    const teamMembers = [
        {
            id: 1,
            name: "Hammad Qaiser",
            title: "Web Developer",
            image: hammadImg,
            twitter: "https://twitter.com/",
            linkedin: "https://linkedin.com/",
            instagram: "https://instagram.com/",
        },
        {
            id: 2,
            name: "Ali Khan",
            title: "UI/UX Designer",
            image: aliImg,
            twitter: "https://twitter.com/",
            linkedin: "https://linkedin.com/",
            instagram: "https://instagram.com/",
        },
        {
            id: 3,
            name: "Sara Ahmed",
            title: "Project Manager",
            image: saraImg,
            twitter: "https://twitter.com/",
            linkedin: "https://linkedin.com/",
            instagram: "https://instagram.com/",
        }, {
            id: 4,
            name: "Saad Ahmed",
            title: "General Manager",
            image: saadImg,
            twitter: "https://twitter.com/",
            linkedin: "https://linkedin.com/",
            instagram: "https://instagram.com/",
        }, {
            id: 5,
            name: "Sarfaraz Ahmed",
            title: "Sales Manager",
            image: sarfarazImg,
            twitter: "https://twitter.com/",
            linkedin: "https://linkedin.com/",
            instagram: "https://instagram.com/",
        },
    ];
    return (
        <>
            <div className="team-container">
                <h1>Meet Our Team</h1>
                <div className="team-grid">
                    {
                        teamMembers.map((member) => {
                            return (
                                <>
                                    <Member
                                        key={member.id}
                                        name={member.name}
                                        title={member.title}
                                        image={member.image}
                                        twitter={member.twitter}
                                        linkedin={member.linkedin}
                                        instagram={member.instagram}
                                    />
                                </>
                            )
                        })
                    }
                </div>
            </div>
        </>
    );
}

export default Team;