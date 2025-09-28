import { Container } from "./container";

export const Header = () => {
  return (
    <>
      <Container>
        <div className="flex flex-col lg:flex-row  lg:justify-between lg:items-center my-2.5 px-6 lg:px-0 space-y-2.5 lg:space-y-0">
          <div className="flex gap-2 items-center ">
            <i className="font-bold" class="fa-solid fa-fan"></i>
            <p className="text-3xl font-bold">zuma</p>
          </div>

          <div>
            <ul className="flex gap-3 text-[20px] font-semibold ">
              <li className="hover:text-blue-500 cursor-pointer">HOME</li>
              <li className="hover:text-blue-500 cursor-pointer">CASES</li>
              <li className="hover:text-blue-500 cursor-pointer">PAGES</li>
              <li className="hover:text-blue-500 cursor-pointer">BLOG</li>
              <li className="hover:text-blue-500 cursor-pointer">SHOP</li>
            </ul>
          </div>

          <div className="flex gap-2 items-center">
            <button className="border-[1px] border-solid px-3 py-1.5 rounded-3xl border-gray-400 text-gray-600 text-[16px] font-medium hover:bg-blue-500 hover:text-white cursor-pointer">
              GET QOUTE
            </button>
            <i className="fa-solid fa-bars text-2xl cursor-pointer hover:text-blue-500"></i>
          </div>
        </div>
      </Container>
    </>
  );
};
