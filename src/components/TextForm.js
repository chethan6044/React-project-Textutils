import React, { useState } from "react";

export default function TextForm(props) {
  const clicked = () => {
    // console.log("clicked" + text);
    let newText = text.toUpperCase();
    setText(newText);
    props.showalert("Converted to uppercase", "success");
  };

  const click = () => {
    // console.log("clicked" + text);
    let newText = text.toLowerCase();
    setText(newText);
    props.showalert("Converted to lowercase", "success");
  };
  const speak = () => {
    let msg = new SpeechSynthesisUtterance();
    msg.text = text;
    window.speechSynthesis.speak(msg);
  };
  const clear = () => {
    let newText = "";
    setText(newText);
    props.showalert("cleared the text", "success");
  };

  const change = (e) => {
    // console.log("change");
    setText(e.target.value);
  };
  const [text, setText] = useState("");
  return (
    <>
      <div
        className="container"
        // style={{
        //   backgroundColor: props.mode === "dark" ? "white" : "black",
        // }}
      >
        <h1>{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={change}
            // style={{
            //   backgroundColor: props.mode === "light" ? "grey" : "white",
            //   color: props.mode === "light" ? "grey" : "white",
            //}}
            id="exampleFormControlTextarea1"
            rows="8"
          ></textarea>
        </div>
        <button className="btn btn-primary mx-2" onClick={clicked}>
          Convert to Uppercase
        </button>
        <button className="btn btn-primary mx-2" onClick={click}>
          Convert to lowercase
        </button>
        <button className="btn btn-primary mx-2" onClick={clear}>
          Clear All
        </button>
        <button type="submit" className="btn btn-primary mx-2" onClick={speak}>
          Speak
        </button>
      </div>

      <div
        className="container my-3"
        // style={{
        //   backgroundColor: props.mode === "dark" ? "white" : "black",
        // }}
      >
        <h1>Your text summary</h1>
        <p>
          {text.split(" ").length} Words and {text.length} Characters
        </p>
        <p>{0.008 * text.split(" ").length}Minutes read</p>
        <h2>Preview</h2>
        <p>
          {text.length > 0
            ? text
            : "Enter something in the textbox above to prview it here."}
        </p>
      </div>
    </>
  );
}
