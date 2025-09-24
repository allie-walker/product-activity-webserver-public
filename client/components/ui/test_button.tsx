import React from "react";


interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  title: string;
  showIcon: boolean;
}

export const Button: React.FC<ButtonProps> = ({ title, showIcon, ...props }) => {
  return (
  
    <button {...props}>
      {title}
      //{showIcon && <Icon/>}
    </button>
  );
};

//export default Button;

//export const Button: React.FC<ButtonProps &
  //React.HTMLProps<HTMLButtonElement>> = ({
  //children,
  //icon,
  //...props,
//}) => (
  //<StyledButton {...props}>
    //{icon && <i className="material-icons">{icon}</i>}
    //{children}
  //</StyledButton>
//);