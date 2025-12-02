import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
import useData from "../../../Hooks/useData";

const HomeComponents = () => {
  const { categories } = useData();
  return (
    <div className="py-10 px-18">
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-7 py-8">
            <p className="text-2xl font-bold text-[#253D4E]">
              Featured Categories
            </p>

            <p className="text-[#253D4E]  hover hover:text-green-700 cursor-pointer">
              {" "}
              Cake & Milk
            </p>
            <p className="text-[#253D4E]  hover hover:text-green-700 cursor-pointer">
              Coffes & Teas
            </p>
            <p className="text-[#253D4E] hover hover:text-green-700 cursor-pointer">
              Pet Foods
            </p>
            <p className="text-[#253D4E] hover hover:text-green-700 cursor-pointer ">
              Vegetables
            </p>
            <div></div>
          </div>
          <div>
            <div className="flex gap-2">
              <div className="h-8 w-8 rounded-full hover hover:bg-[#29A56C] duration-500 text-gray-400 hover:text-white  cursor-pointer flex items-center justify-center border border-gray-100">
                <FaArrowLeft className="text-sm" />
              </div>
              <div className="h-8 w-8 rounded-full flex hover hover:bg-[#29A56C] duration-500  text-gray-400 hover:text-white cursor-pointer items-center justify-center border border-gray-100">
                <FaArrowRight />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex gap-4 ">
        {categories.slice(0, 10).map((category) => (
          <div
            key={category.id}
            className="border border-gray-100  rounded-md hover hover:border-indigo-200"
          >
            <img
              className="h-25 w-45 hover hover:scale-105 duration-200"
              src={category.image}
              alt=""
            />
            <div className="items-center text-center">
              <p>{category.name}</p>
              <p>{category.items}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeComponents;
