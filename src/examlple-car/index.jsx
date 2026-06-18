import { useState } from "react";

export default function ExampleCar() {
  const [url, setUrl] = useState("/img/red-car.jpg");

  // const handleRed = () => {
  //     setUrl("/img/red-car.jpg");
  // };

  // const handleBlack = () => {
  //     setUrl("/img/black-car.jpg");
  // };

  // const handleSilver = () => {
  //     setUrl("/img/silver-car.jpg");
  // };

  const handleChangeUrl = (url) => {
    setUrl(url);
  };

  return (
    <div>
      <h1>ExampleCar</h1>
      <div className="grid grid-cols-2">
        <div>
          <img src={url} alt="" />
        </div>
        <div>
          <button
            onClick={() => handleChangeUrl("/img/red-car.jpg")}
            type="button"
            class="text-white bg-danger box-border border border-transparent hover:bg-danger-strong focus:ring-4 focus:ring-danger-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
          >
            Red
          </button>

          <button
            onClick={() => handleChangeUrl("/img/black-car.jpg")}
            type="button"
            class="text-white bg-black box-border border border-transparent hover:bg-danger-strong focus:ring-4 focus:ring-danger-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
          >
            Black
          </button>

          <button
            onClick={() => handleChangeUrl("/img/silver-car.jpg")}
            type="button"
            class="text-black bg-white box-border border border-transparent hover:bg-danger-strong focus:ring-4 focus:ring-danger-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
          >
            Silver
          </button>
        </div>
      </div>
    </div>
  );
}
