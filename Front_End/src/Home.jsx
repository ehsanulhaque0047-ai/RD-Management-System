import Button from "react-bootstrap/Button";
import "./Home.css";
export default function Home() {
  function test() {
    alert("..you clicked me..");
  }
  return (
    <>
      <p>This is Home</p>
      <Button className="home-btn" variant="secondary" onClick={test}>
        Secondary
      </Button>
    </>
  );
}
