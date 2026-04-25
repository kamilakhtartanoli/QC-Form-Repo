import React from "react";
import { useForm } from "react-hook-form";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import QcTables from "./QcTables";
import { useState } from "react";

const Qcform = () => {
  const leftside = [
    { label: "DocEntry", type: "text" },
    { label: "GRPO", type: "number" },
    { label: "Item Code", type: "number" },
    { label: "Actual Quantity", type: "number" },
    { label: "Batch No", type: "number" },
    { label: "Status", type: "text" },
    { label: "Receiving Date", type: "date" },
    { label: "Sample Quantity", type: "number" },
    { label: "Mfg Date", type: "date" },
    { label: "Numner of Container", type: "number" },
    { label: "Vendor Batch Number", type: "number" },
    { label: "Sampling Date", type: "date" },
    { label: "Vendor Exp/Retest Date", type: "date" },
    { label: "DocNum", type: "number" },
  ];
  const rightside = [
    { label: "Type", type: "text" },
    { label: "Supplier", type: "text" },
    { label: "Item Name", type: "text" },
    { label: "Manufacturer", type: "text" },
    { label: "Qc Ref No", type: "number" },
    { label: "Re Test Date", type: "date" },
    { label: "Analysis Date", type: "date" },
    { label: "SFG/FG-Reciept", type: "text" },
    { label: "Exp Date", type: "date" },
    { label: "Specification Number", type: "number" },
    { label: "Batch Size", type: "number" },
    { label: "Release Date", type: "date" },
    { label: "Vendor Mfg Date", type: "date" },
    { label: "Update Date", type: "date" },
  ];
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
  } = useForm();
  const [rows, setRows] = useState(
    Array.from({ length: 5 }, () => ({
      itemCode: "",
      itemName: "",
      categoryName: "",
      specification: "",
      status: "",
      result: "",
    })),
  );
  const onSubmit = (data) => {
    const fullData = {
      formData: data,
      tableData: rows,
    };

    const oldata = JSON.parse(localStorage.getItem("qc_form")) || [];
    const updatedata = [...oldata, fullData];

    localStorage.setItem("qc_form", JSON.stringify(updatedata));

    console.log(updatedata);
  };
  return (
    <>
      <div className="w-full bg-[#021a54] text-white py-2 px-1">
        <h1 className="tracking-wider text-md">QC FORM</h1>
      </div>
      <div>
        <form className="mt-4 flex flex-col" onSubmit={handleSubmit(onSubmit)}>
          <div className="w-full grid grid-cols-2 gap-4 max-w-5xl">
            {/* left side */}
            <div className="space-y-0.5 text-sm">
              {leftside.map((item, index) => {
                return (
                  <div className="grid grid-cols-2" key={index}>
                    <label htmlFor="" className="text-[#00091d] tracking-wide">
                      {item.label}
                    </label>
                    <input
                      type={item.type}
                      {...register(item.label.replace(/\s+/g, ""), {
                        required: true,
                      })}
                      className={`border px-1 text-[#021a54] ${errors[item.label.replace(/\s+/g, "")] ? "border-red-500" : "border-gray-500"}`}
                    />
                  </div>
                );
              })}
            </div>
            {/* right side */}
            <div className="space-y-0.5 text-sm">
              {rightside.map((item, index) => {
                return (
                  <div className="grid grid-cols-2" key={index}>
                    <label htmlFor="" className="text-[#00091d] tracking-wide">
                      {item.label}
                    </label>
                    <input
                      type={item.type}
                      {...register(item.label.replace(/\s+/g, ""), {
                        required: true,
                      })}
                      className={`border px-1 ${errors[item.label.replace(/\s+/g, "")] ? "border-red-500" : "border-gray-400"}`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
          {/* tableshow hoga */}
          <QcTables
            rows={rows}
            setRows={setRows}
            register={register}
            errors={errors}
            setError={setError}
            clearErrors={clearErrors}
          />
          <div className="mt-5">
            <button className="bg-[#021a54] px-3 py-1 text-white">ADD</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Qcform;
