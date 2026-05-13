import React from "react";
import { FOOTER_DATA } from "../../utils/Helper";

const Fooetr = () => {
  return (
    <footer className="px-4 pt-22.5 pb-7.5">
      <div className="max-w-290 mx-auto">
        <div className="flex flex-row  justify-between flex-wrap max-[966px]:justify-center max-[966px]:gap-5 max-[966px]:text-center">
          <div className="max-w-42 w-full ">
            <h1 className="font-semibold text-[26px] leading-[115.999%] tracking-[-2%] text-blue">
              chat <span className="font-[275] text-[26px] ">app</span>
            </h1>
            <p className="font-normal text-[15px] leading-[160%] mt-4.5 text-thin-gray">
              The last team chat you will ever need.
            </p>
          </div>

          <div className="flex gap-7.5 flex-wrap max-md:justify-center">
            {FOOTER_DATA.map((section, index) => (

              <div key={index}>
                <h3 className="w-42.25 font-normal text-[18px] leading-[162%] ">{section.title}</h3>

              <ul className="flex flex-col gap-3 mt-5 ">
              {section.links.map((item, a) => (
                <a key={a} href="/">
                  <li className="w-42 font-normal text-[13px] leading-[162%] text-thin-gray">{item}</li>
                </a>
              ))}
              </ul>
              </div>
              
            ))}
          </div>
        </div>
        <p className="mt-45 font-normal text-[13px] leading-[162%] text-thin-gray">
          © Copyright ChatApp Inc.
        </p>
      </div>
    </footer>
  );
};

export default Fooetr;
