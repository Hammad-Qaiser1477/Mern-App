import StudentDetail from "./Components/StudentDetail";
function App(){
  return(
    <>
    
    <div className="container mt-5">
      <div className="row">
        <StudentDetail name="Hammad" title="React Developer"email="hammad@gmail.com"contact="0310-8528589"/>
        <StudentDetail name="Anas" title="PHP Developer"email="Ansa@gmail.com"contact="0311-8965289"/>
        <StudentDetail name="Hamza" title="Java Developer"email="Hamza@gmail.com"contact="0310-8526422"/>
      </div>
      </div>
      </>
  )
}
export default App;