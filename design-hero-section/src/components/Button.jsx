const Button = ({ children, bgColor = "bg-(--color-secondary)" }) => {
  return (

    <button
      className={`${bgColor}  rounded-[18px] px-2 cursor-pointer whitespace-nowrap`}
    >
      {children}
    </button>
    
  );
};

export default Button;
