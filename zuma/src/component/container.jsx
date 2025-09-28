export const Container = (props) => {
  return (
    <>
      <div className="max-w-[1200px] mx-auto">{props.children}</div>
    </>
  );
};
