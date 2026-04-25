import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MasterData from "@/forms/MasterData";
import ParameterMapping from "@/forms/ParaMeterMapping";

const Realqcform = () => {
  return (
    <div className="p-2">
      {/* HEADER */}
      <div className="bg-[#021a54] text-white px-3 py-2 text-sm font-medium">
        Quality Control
      </div>

      <Tabs defaultValue="master" className="w-full mt-2">

        {/* TAB BUTTONS */}
        <TabsList className="grid grid-cols-3 w-full bg-gray-200 p-1 rounded-md">
          
          <TabsTrigger
            value="master"
            className="text-xs data-[state=active]:bg-[#021a54] data-[state=active]:text-white"
          >
            Master Data
          </TabsTrigger>

          <TabsTrigger
            value="mapping"
            className="text-xs data-[state=active]:bg-[#021a54] data-[state=active]:text-white"
          >
            Parameter Mapping
          </TabsTrigger>

          <TabsTrigger
            value="qc"
            className="text-xs data-[state=active]:bg-[#021a54] data-[state=active]:text-white"
          >
            QC Receipt
          </TabsTrigger>

        </TabsList>

        {/* ================= MASTER TAB ================= */}
        <TabsContent value="master" className="mt-3">
         <MasterData />
        </TabsContent>

        {/* ================= MAPPING TAB ================= */}
        <TabsContent value="mapping" className="mt-3">
          <ParameterMapping />
        </TabsContent>

        {/* ================= QC TAB ================= */}
        <TabsContent value="qc" className="mt-3">
         <h1>QC Tab</h1>
        </TabsContent>

      </Tabs>
    </div>
  );
};

export default Realqcform;