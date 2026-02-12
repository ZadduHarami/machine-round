import { Fragment, useState, type JSX } from "react";

type Props = {
  data?: {
    first: string;
    second: string;
    third: string;
    fourth: string;
  };
};

export default function KeyPressCOmponent({ data }: Props): JSX.Element {
  console.log(data);

  const [addRemDiv, setAddRemDiv] = useState(true);
  const [acolorChange, setAColorChange] = useState(true);
  const [bcolorChange, setBColorChange] = useState(true);
  const [ccolorChange, setCColorChange] = useState(true);
  const [dcolorChange, setDColorChange] = useState(true);

  const listener = new window.keypress.Listener();

  console.log(listener, "keys");

  //   listener.simple_combo("shift s", function () {
  //     console.log("You pressed shift and s");
  //   });

  //   // There are also a few other shortcut methods:

  //   // If we want to register a counting combo
  //   listener.counting_combo("tab space", function (e, count) {
  //     console.log("You've pressed this " + count + " times.");
  //   });

  //   // If you want to register a sequence combo
  //   listener.sequence_combo(
  //     "up up down down left right left right b a enter",
  //     function () {
  //       lives = 30;
  //     },
  //     true,
  //   );
  return (
    <Fragment>
      <div className="alphabets">
        <div className="step1">
          <div
            onClick={() => setAColorChange(!acolorChange)}
            className={`alphaDiv ${acolorChange ? "blueColor" : "greenCOlor"}`}
          >
            {data?.first}
          </div>
          <div
            onClick={() => setBColorChange(!bcolorChange)}
            className={`alphaDiv ${bcolorChange ? "blueColor" : "greenCOlor"}`}
          >
            {data?.second}
          </div>
        </div>
        <div className="step2">
          <div
            onClick={() => setCColorChange(!ccolorChange)}
            className={`alphaDiv ${ccolorChange ? "blueColor" : "greenCOlor"}`}
          >
            {data?.third}
          </div>
          {addRemDiv && (
            <div
              onClick={() => setDColorChange(!dcolorChange)}
              className={`alphaDiv ${dcolorChange ? "blueColor" : "greenCOlor"}`}
            >
              {data?.fourth}
            </div>
          )}
        </div>
      </div>

      <div className="btnDiv">
        <div className="btn">
          <button
            className="addRemoveBtn"
            onClick={() => {
              setAddRemDiv(!addRemDiv);
            }}
          >{`${addRemDiv ? "UnMount" : "Mount"} ${data?.fourth}`}</button>
        </div>
        <div className="textDiv">
          <p>{`Click ${data?.first} or Press Shift to Toggle ${data?.first}`}</p>
          <p>{`Click ${data?.second} or Press Shift to Toggle ${data?.second}`}</p>
          <p>{`Click ${data?.third} or Press Shift to Toggle ${data?.third}`}</p>
          {addRemDiv && (
            <p>{`Click ${data?.fourth} or Press Shift to Toggle ${data?.fourth}`}</p>
          )}
        </div>
      </div>
    </Fragment>
  );
}
