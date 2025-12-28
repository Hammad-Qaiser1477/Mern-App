import CounterPage from "./assets/views/CounterPage";
import DisplayUsers from "./assets/views/DisplayUsers";
import Employee from "./assets/views/passing";

function App() {
  return (
    <>
      {/* <DisplayUsers />
       */}
       <Employee name="Muhammad Ali" email="ma@gmail.com" contact="1234567890"
       remarks={
        <>
        <h4>Employee Of The Month</h4>
        <p>Good Contribution in team</p>
        </>
       }
       />
       <Employee name="Muhammad Anas" email="anas@gmail.com" contact="1232567890"
       remarks={
        <>
        <h4>Bad Employee Of The Month</h4>
        <p>Contract Cancelled</p>
        </>
       }
       >
        <ul>
          <li>Html</li>
          <li>Css</li>
          <li>JavaScript</li>
          <li>Php</li>
        </ul>
       </Employee>
    </>
  );
}

export default App;
