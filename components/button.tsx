import React from 'react'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "danger";
};

export default function Button({ children, variant="primary", ...props }: ButtonProps) {

  const styles = {
    primary: "bg-[#F3E37C] hover:bg-[#F3D34A] active:bg-[#D8CA75]",
    secondary: "bg-[#FFFFFF] hover:bg-[#F2F2F7] active:bg-[#E7E9EC]",
    danger: ""
  };


  return (
    <button
        {...props}
    className={`rounded-[10px] px-[24px] py-[12px] transition border border-[#D1D1D6] border-[0.5px] font-normal text-[#5A5A5A] text-sm ${styles[variant]}`}>
        {children}
    </button>
  )
}
