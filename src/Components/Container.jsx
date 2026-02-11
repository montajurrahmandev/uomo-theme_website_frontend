

const Container = ({className,children}) => {
  return (
    <div className={`max-w-[95%] lg:max-w-[1320px] m-auto ${className}`}>
      {children}
    </div>
  );
}

export default Container