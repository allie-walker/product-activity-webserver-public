import React from "react";

//interface fileInput extends React.InputHTMLAttributes<HTMLInputElement> {
  //name: string;
  //index: int;
  //input_type: string;
//};

//export const FileInput: React.FC<InputProps> = ({name, index, input_type, ...props }) => {
  //return (
    //<input className="w-[70%]" id={name} {...props}>
    //</input>
  //);
  //return (<input {...props}></input>
				  
  //);
//};

const onFileChange = async () => {
	  if (!event.target.files?.length) {
      return;
    }
	console.log("HERE!")
	console.log(event.target)
	//Array.from(event.target.files).forEach((file) => {
	  //console.log(event.target.name)
	  //console.log(event)
	  //TODO: Figure out how to get index here
      //formData.append(event.target.name, file);
	  //formData.append("test", "test!");
	  //console.log(formData)
    //});
	//formRef.current?.reset();
	//console.log("ONCHANGE CALLED")
    //const config = {
      //headers: { 'content-type': 'multipart/form-data' },
      //onUploadProgress: (event) => {
        //console.log(`Current progress:`, Math.round((event.loaded * 100) / event.total));
      //},
    //};
	//TODO: check if file is ok
    //const response = await axios.post('/api/submit', formData, config);

    //console.log('response', response.data);
  };

export default function FileInput({name, index, input_type, formData}){
	if(input_type == "GBK"){
		return(<input
                    className="w-[70%]"
                    key={"/" + index + "/gen"}
                    required
                    type="file"
                    accept=".gbk"
					uploadFileName='theFiles'
					name='theFiles'
					index_name="hi"
					onChange={onFileChange}
                  ></input>)
	}
	else{
		return(<input className="w-[70%]" type="file" accept=".txt" name={name} index={index} onChange={onFileChange} />)
	}
}


//export default fileInput;
