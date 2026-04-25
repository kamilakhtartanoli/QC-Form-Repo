import React from "react";
import { useForm } from "react-hook-form";

const ParameterMapping = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log("MAPPING DATA:", data);
    reset();
  };

  return (
    <div className="p-3 text-xs w-96">

      {/* HEADER */}
      <div className="bg-[#021a54] text-white px-3 py-2 text-sm mb-3">
        PARAMETER MAPPING FORM
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">

        {/* ITEM NO */}
        <div className="grid grid-cols-2 items-center gap-2">
          <label>Item No</label>
          <input
            type="text"
            className="border border-gray-500 p-1"
            {...register("itemNo", {
              required: "Item No required",
            })}
          />
        </div>

        {/* ITEM GROUP */}
        <div className="grid grid-cols-2 items-center gap-2">
          <label>Item Group</label>
          <select
            className="border border-gray-500 p-1"
            {...register("itemGroup", {
              required: "Item Group required",
            })}
          >
            <option value="">Select Group</option>
            <option value="raw">Raw Material</option>
            <option value="finish">Finished Goods</option>
            <option value="packaging">Packaging</option>
          </select>
        </div>

        {/* STAGE */}
        <div className="grid grid-cols-2 items-center gap-2">
          <label>Stage</label>
          <select
            className="border border-gray-500 p-1"
            {...register("stage", {
              required: "Stage required",
            })}
          >
            <option value="">Select Stage</option>
            <option value="incoming">Incoming</option>
            <option value="inprocess">In Process</option>
            <option value="final">Final</option>
          </select>
        </div>

        {/* CHECKBOX (ACTIVE) */}
        <div className="grid grid-cols-2 items-center gap-2">
          <label>Active</label>
          <input
            type="checkbox"
            {...register("isActive")}
            className="w-4 h-4"
          />
        </div>

        {/* PARAMETER CODE (from Master Data reference) */}
        <div className="grid grid-cols-2 items-center gap-2">
          <label>Parameter Code</label>
          <input
            type="text"
            className="border border-gray-500 p-1"
            {...register("parameterCode", {
              required: "Parameter Code required",
            })}
          />
        </div>

        {/* FREQUENCY */}
        <div className="grid grid-cols-2 items-center gap-2">
          <label>Frequency</label>
          <select
            className="border border-gray-500 p-1"
            {...register("frequency", {
              required: "Frequency required",
            })}
          >
            <option value="">Select Frequency</option>
            <option value="each">Each Batch</option>
            <option value="hourly">Hourly</option>
            <option value="daily">Daily</option>
          </select>
        </div>

        {/* FREQUENCY VALUE */}
        <div className="grid grid-cols-2 items-center gap-2">
          <label>Frequency Value</label>
          <input
            type="number"
            className="border border-gray-500 p-1"
            placeholder="e.g 5, 10, 20"
            {...register("frequencyValue", {
              required: "Frequency Value required",
            })}
          />
        </div>
      </form>
    </div>
  );
};

export default ParameterMapping;