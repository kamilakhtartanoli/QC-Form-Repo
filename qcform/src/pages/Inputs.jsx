import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Inputs = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <h1 className="text-2xl font-bold mb-6 text-center">QC ERP FORM</h1>

      {/* Form Container */}
      <div className="bg-white p-6 rounded shadow">
        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* LEFT SIDE */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="Doc-Entry">Doc Entry</Label>
              <Input id="Doc-Entry" placeholder="Enter Doc Entry" />
            </div>

            <div>
              <Label htmlFor="grpo">GRPO</Label>
              <Input id="GRPO" placeholder="Enter GRPO" />
            </div>

            <div>
              <Label htmlFor="item-Code">Item Code</Label>
              <Input id="item-Code" placeholder="Enter Item Code" />
            </div>

            <div>
              <Label htmlFor="Quantity">Quantity</Label>
              <Input id="Quantity" type="number" placeholder="Enter Quantity" />
            </div>

            <div>
              <Label htmlFor="Batch-Number">Batch Number</Label>
              <Input id="Batch Number" type='number' placeholder="Enter Batch Number" />
            </div>
            <div>
              <Label htmlFor="Status">Status</Label>
              <Input id="Status" placeholder="Enter Status" />
            </div>
            <div>
              <Label htmlFor="Receiving-Date">Receiving Date</Label>
              <Input id="Receiving Date" type='date' placeholder="Enter Receiving Date" />
            </div>
            <div>
              <Label htmlFor="Sample-Quantity">Sample Quantity</Label>
              <Input id="Sample Quantity" type={'Number'} placeholder="Enter Sample Quantity" />
            </div>
            <div>
              <Label htmlFor="Mfg-Date">Mfg Date</Label>
              <Input id="Mfg-Date" placeholder="Enter Mfg Date" />
            </div>
            <div>
              <Label htmlFor="Number-of-Container">No of Container</Label>
              <Input
              type={'Number'}
                id="Number-of-Container"
                placeholder="Enter Number of Container"
              />
            </div>
            <div>
              <Label htmlFor="Vendor Batch Number">Vendor Batch Number</Label>
              <Input
              type={'number'}
                id="Vendor-Batach-Number"
                placeholder="Enter Vendor Batch Number"
              />
            </div>
            <div>
              <Label htmlFor="Sampling Date">Sampling Date</Label>
              <Input type={'date'} id="Sampling-Date" placeholder="Enter Sampling Date" />
            </div>
            <div>
              <Label htmlFor="Vendor Exp/Retest Date">
                Vendor Exp/Retest Date
              </Label>
              <Input type='date' id="Vendor-Exp/Retest-Date" />
            </div>
            <div>
              <Label htmlFor="DocNum">DocNum</Label>
              <Input type='number' id="DocNum" placeholder="Enter DocNum" />
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-4">
            <div>
                <Label htmlFor='Type'>Type</Label>
                <Input id='Type' placeholder='Enter Type'/>
            </div>
            <div>
                <Label htmlFor='Supplier'>Supplier</Label>
                <Input id='Supplier' placeholder='Enter Supplier'/>
            </div>
              <div>
                <Label htmlFor='Item Name'>Item Name</Label>
                <Input id='Item-Name' placeholder='Item Name'/>
            </div>
              <div>
                <Label htmlFor='Manufacturer'>Manufacturer</Label>
                <Input id='Manufacturer' placeholder='Manufacturer'/>
            </div>
              <div>
                <Label htmlFor='Qc Ref No'>Qc Ref No</Label>
                <Input type={'number'} id='Qc-Ref-No' placeholder='Enter Qc Ref No'/>
            </div>
              <div>
                <Label htmlFor='Re Test Date'>Re Test Date</Label>
                <Input type='date' id='ReTestDate' placeholder='Re Test Date'/>
            </div>
            <div>
                <Label htmlFor='analysis-date'>Analysis Date</Label>
                <Input type={'date'} id='Analysis-date' placeholder='Enter Analysis Date' />
            </div>
            <div>
                <Label htmlFor='SFG/FG'>SFG/Fg-Receipt</Label>
                <Input id='SFG/FG' placeholder='Enetr SFG/Fg-Receipt'/>
            </div>
            <div>
                <Label htmlFor='Expdate'>Exp Date</Label>
                <Input type={'date'} id='Expdate' placeholder='Enter Exp date'/>
            </div>
            <div>
                <Label htmlFor='Specification-reference'>Specification Referance Number</Label>
                <Input id='Specification-Reference' placeholder='Enetr Specification Reference'/>
            </div>
            <div>
                <Label htmlFor='Batch-size'>Batch Size</Label>
                <Input type={'number'} id='Batch-size' placeholder='Enter Batch Size'/>
            </div>
            <div>
                <Label htmlFor='Release-Date'>Release Date</Label>
                <Input type={'date'} id='Release-date' placeholder='Enter Release Date'/>
            </div>
            <div>
                <Label htmlFor='Vendor-Mfg-Date'>Vendor Mfg Date</Label>
                <Input type={'date'} id='Vendor-Mfg-Date'/>
            </div>
            <div>
                <Label htmlFor='update-date'>Update Date</Label>
                <Input type={'date'} id='update-date' placeholder='Enter Update Date'/>
            </div>
          </div> 
        </div>

        {/* BUTTON */}
        <div className="mt-6 flex justify-center">
          <button className="bg-[#021a54] text-white px-6 py-2 rounded hover:bg-[#042c88]">
            Submit QC Form
          </button>
        </div>
      </div>
    </div>
  );
};

export default Inputs;
