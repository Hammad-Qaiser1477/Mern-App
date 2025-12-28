import "./HomePage.css"
function HomePage(){
    let cardStyle={
        backgroundColor:"WhiteSmoke",
        textAlign:"Center",
        padding:"3px",
        border:"1px solid black"
    }
    return(
        <>
        <div>
            <h1 id="title">Vegetable Mart</h1>
        <div className="veg-row">
            <div className="col" style={cardStyle}>
                <h1>Tomato</h1>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Minima, neque consequuntur labore enim nulla quisquam mollitia ullam ex temporibus minus eius natus vel quae eligendi, necessitatibus totam pariatur doloribus quo repellat provident voluptas corporis ipsa? Blanditiis accusamus quaerat saepe, minima aut nemo dolore deserunt nulla non deleniti iusto optio totam?</p>
            </div>
            <div className="col" style={cardStyle}>
                <h1>Pea</h1>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Minima, neque consequuntur labore enim nulla quisquam mollitia ullam ex temporibus minus eius natus vel quae eligendi, necessitatibus totam pariatur doloribus quo repellat provident voluptas corporis ipsa? Blanditiis accusamus quaerat saepe, minima aut nemo dolore deserunt nulla non deleniti iusto optio totam?</p>
            </div>
            <div className="col" style={cardStyle}>
                <h1>Carrot</h1>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Minima, neque consequuntur labore enim nulla quisquam mollitia ullam ex temporibus minus eius natus vel quae eligendi, necessitatibus totam pariatur doloribus quo repellat provident voluptas corporis ipsa? Blanditiis accusamus quaerat saepe, minima aut nemo dolore deserunt nulla non deleniti iusto optio totam?</p>
            </div>
        </div>
        </div>

        </>
    )
}
export default HomePage