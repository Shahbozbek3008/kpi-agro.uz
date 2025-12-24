import React from "react";
import { ButtonStyle } from "./buttonStyle";

function Button({
  backgroundcolor,
  textcolor,
  width,
  bordercolor,
  text,
  onclickbutton,
  disabled,
  typebutton = "button",
  icon,
  opacity,
  form,
  id,
  className,
}) {
  return (
    <ButtonStyle
      backgroundcolor={backgroundcolor}
      textcolor={textcolor}
      width={width}
      bordercolor={bordercolor}
      onClick={onclickbutton}
      disabled={disabled}
      type={typebutton}
      opacity={opacity}
      form={form}
      id={id}
      className={className}
    >
      {icon}
      {text}
    </ButtonStyle>
  );
}

export default Button;
