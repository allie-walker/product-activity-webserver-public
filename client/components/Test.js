import React from "react";

function Test({ page }) {
  return (
    <div
      className={`${
        page !== "Test" ? "hidden" : ""
      } flex flex-col w-[70%] lg:w-[85%] bg-white rounded-tr-xl rounded-br-xl overflow-hidden`}
    >
      <h1 className="inline-block p-5 text-center text-3xl ml-0 mt-0 mr-4 mb-4 text-slate-800 font-bold cursor-pointer">
        Test
      </h1>
      <form action="/api/submit" method="post">
        <div className="flex justify-center w-full">
          <input
            className="border-2 w-[50%] text-center rounded-sm m-4 border-black"
            type="text"
            required
            id="SessionName"
            name="SessionName"
            placeholder="Enter session name"
            //value={sessionName}
            //onChange={(e) => {
            //setSessionName(e.target.value);
            //find session and display information
            //}}
          />
        </div>
        <label htmlFor="first">First name:</label>
        <input type="text" id="first" name="first" />
        <label htmlFor="last">Last name:</label>
        <input type="text" id="last" name="last" />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Test;

//<form action="/api/submit" method="post">
//<label for="first">First name:</label>
//<input type="text" id="first" name="first" />
//<label for="last">Last name:</label>
//<input type="text" id="last" name="last" />
//<button type="submit">Submit</button>
//</form>
