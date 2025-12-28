function ReactJSX(){
    let name = "Hammad Qaiser"
    let age = 17
    let address = {
        city:"Karachi",
        contact:"03108528589",
        email:"hammad@gmail.com"
    }
    let skills = ["JS","React","NodeJS","Python"]
    return(
        <>
        <h4>Name {name}</h4>
        <p><b>Age:</b>{age}</p>
        {
            age < 18 ? <p>I am Young </p> : <p>I am Adult</p>
        }

        <p>
            <b>City:</b>{address.city}
        </p>
        <p>
            <b>Contact:</b>{address.contact}
        </p>
        <p>
            <b>email:</b>{address.email}
        </p>

        <h4>Skills</h4>
        <ul>
            {
                skills.map((skill)=>{
                    return(
                        <li>{skill}</li>
                    )
                })
            }
        </ul>
        </>
    )
}
export default ReactJSX
