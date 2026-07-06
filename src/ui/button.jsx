function Button() {
  return (
    <button
      type="button"
      className=" md:px-7  px-6 md:py-4 sm:py-2 py-2 rounded-lg border-2 border-primary bg-primary text-white font-medium transition-colors duration-200 hover:bg-blue-700 hover:border-blue-700"
    >
     <span className=" md:text-2xl sm:text-xl text-[15px] font-bold text-white ">Get Started</span> 
    </button>
  );
}

export default Button;