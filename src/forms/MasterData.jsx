import React from "react";
import { useForm } from "react-hook-form";

const MasterData = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log("MASTER DATA:", data);
    reset();
  };

  return (
    <div className="p-3 text-xs w-90">
      
      {/* HEADER */}
      <div className="bg-[#021a54] text-white px-3 py-2 text-sm mb-3">
        MASTER DATA FORM
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">

        {/* PARAMETER CODE */}
        <div className="grid grid-cols-2 items-center gap-2">
          <label>Parameter Code</label>
          <input
            type="number"
            className="border border-gray-500 p-1"
            {...register("parameterCode", {
              required: "Parameter Code required",
            })}
          />
        </div>
        {errors.parameterCode && (
          <p className="text-red-500">{errors.parameterCode.message}</p>
        )}

        {/* PARAMETER NAME */}
        <div className="grid grid-cols-2 items-center gap-2">
          <label>Parameter Name</label>
          <input
            type="text"
            className="border p-1 border-gray-500"
            {...register("parameterName", {
              required: "Parameter Name required",
            })}
          />
        </div>

        {/* UOM DROPDOWN */}
        <div className="grid grid-cols-2 items-center gap-2">
          <label>UOM</label>
          <select
            className="p-1 border border-gray-500"
            {...register("uom", { required: "UOM required" })}
          >
            <option value="">Select UOM</option>
            <option value="kg">KG</option>
            <option value="pound">Pound</option>
            <option value="mm">MM</option>
            <option value="cm">CM</option>
          </select>
        </div>

        {/* TYPE */}
        <div className="grid grid-cols-2 items-center gap-2">
          <label>Type</label>
          <select
            className="p-1 border border-gray-500"
            {...register("type", { required: "Type required" })}
          >
            <option value="">Select Type</option>
            <option value="length">Length</option>
            <option value="width">Width</option>
          </select>
        </div>

        {/* STANDARD VALUE */}
        <div className="grid grid-cols-2 items-center gap-2">
          <label>Standard Value</label>
          <input
            type="text"
            placeholder="e.g 50 mm"
            className="border border-gray-500 p-1"
            {...register("standardValue", {
              required: "Standard Value required",
            })}
          />
        </div>

        {/* TOLERANCE VALUE */}
        <div className="grid grid-cols-2 items-center gap-2">
          <label>Tolerance Value</label>
          <select
            className="p-1 border border-gray-500"
            {...register("toleranceValue", {
              required: "Tolerance required",
            })}
          >
            <option value="">Select Range</option>
            <option value="48-52">48 - 52 mm</option>
            <option value="49-51">49 - 51 mm</option>
            <option value="45-55">45 - 55 mm</option>
          </select>
        </div>
      </form>
    </div>
  );
};

export default MasterData;