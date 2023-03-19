import React from "react";

export const FileComponent = () => {
  return (
    <div className="flex-col">
      <input
        className="w-[70%] block"
        key={"/" + index + "/gen"}
        required
        type="file"
        accept=".gbk"
        onChange={(e) => {
          if (!e.target?.files[0]?.name.includes(".gbk")) {
            if (typeof e.target?.files[0]?.name !== undefined) {
              let docnew = [...doc];
              docnew[index] = 1;
              setDoc(docnew);
            }
          } else {
            let docnew = [...doc];
            docnew[index] = 0;
            setDoc(docnew);
          }
        }}
      ></input>

      <input
        className="w-[70%]"
        key={"/" + index + "/rx"}
        type="file"
        accept=".txt"
        onChange={(e) => {
          console.log(e.target?.files[0]?.name);
        }}
      ></input>
    </div>
  );
};
