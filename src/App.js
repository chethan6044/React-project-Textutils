import "./App.css";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import About from "./components/About";
import { useState } from "react";
import Alert from "./components/Alert";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

function App() {
  // const [mode, setmode] = useState(`light`);

  // const toggle = () => {
  //   if (mode === "light") {
  //     setmode("dark");
  //     document.body.style.backgroundColor = "grey";
  //     showalert("Dark mode has been enabled", "success")
  //   } else {
  //     setmode("light");
  //     document.body.style.backgroundColor = "white";
  //     showalert("Light mode has been enabled", "success")
  //   }
  // };
  const [alert, setalert] = useState(null);

  const showalert = (message, type) => {
    setalert({
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setalert(null);
    }, 1500);
  };

  return (
    <>
      <Router>
        <Navbar
          title="TextUtils"
          aboutText="About Us"
          // mode={mode}
          // togglemode={toggle}
        />
        <Alert alert={alert} />
        <div className="container my-3">
          <Routes>
            <Route exact path="/about" element={<About />} />
            <Route
              exact
              path="/"
              element={
                <TextForm
                  showalert={showalert}
                  heading="Enter the text to analyze below."
                />
              }
            />
          </Routes>
        </div>
      </Router>
    </>
  );
}

//   return (
//     <>
//       <routes>
//         <Navbar
//           title="TexTUtils"
//           aboutText="About Us"
//           // mode={mode}
//           // togglemode={toggle}
//         />
//         <Alert alert={alert} />
//         <div className="container my-3">
//           <Route path="/about">element = {<About />}</Route>
//           <Route path="/">
//             element=
//             {
//               <TextForm
//                 showalert={showalert}
//                 heading="Enter the text to analyze below."
//               />
//             }
//           </Route>
//         </div>
//       </routes>
//     </>
//   );
// }

export default App;
