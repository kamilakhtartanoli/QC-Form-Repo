import React from "react";

const QcTables = ({ rows, setRows }) => {
  const isRowFilled = (row) => {
    return Object.values(row).every(
      (value) => value && value.toString().trim() !== "",
    );
  };

  const handleChange = (index, field, value) => {
    const updatedRows = [...rows];
    updatedRows[index][field] = value;

    const currentRow = updatedRows[index];
    const isLastRow = index === rows.length - 1;
    const rowFilled = isRowFilled(currentRow);

    let finalRows = updatedRows;


    if (isLastRow && rowFilled) {
      finalRows = [
        ...updatedRows,
        {
          itemCode: "",
          itemName: "",
          categoryName: "",
          specification: "",
          status: "",
          result: "",
        },
      ];
    }

    setRows(finalRows);
  };
  const deleteRow = (indexToRemove) => {
    if (rows.length === 1) return;
    setRows(rows.filter((_, index) => index !== indexToRemove));
  };
  const handlePaste = (e) => {
    e.preventDefault();

    const text = e.clipboardData.getData("text");

    const pastedRows = text
      .split("\n")
      .filter((row) => row.trim() !== "")
      .map((row) => row.split("\t"));

    const keys = [
      "itemCode",
      "itemName",
      "categoryName",
      "specification",
      "status",
      "result",
    ];

    const newRows = pastedRows.map((row) => {
      let obj = {};
      keys.forEach((key, i) => {
        obj[key] = row[i] || "";
      });
      return obj;
    });

    setRows(newRows);
  };
  return (
    <>
      {/* TABLE */}
      <div
        className="w-full h-[250px] overflow-x-auto overflow-y-auto mt-3 border"
        onPaste={handlePaste}
      >
        <table className="w-[100%] border-gray-400">
          {/* HEADER */}
          <thead className="sticky top-0 bg-[#021a54] text-white z-10">
            <tr>
              <th className="py-1 text-xs font-light w-[120px] border-r border-l border-gray-400">Item Code</th>
              <th className="py-1 text-xs font-light w-[120px] border-r border-l border-gray-400">Item Name</th>
              <th className="py-1 text-xs font-light w-[120px] border-r border-l border-gray-400">Category</th>
              <th className="py-1 text-xs font-light w-[300px] border-r border-l border-gray-400">
                Specification
              </th>
              <th className="py-1 text-xs font-light w-[100px] border-r border-l border-gray-400">Status</th>
              <th className="py-1 text-xs font-light w-[100px] border-r border-l border-gray-400">Result</th>
              <th className="py-1 text-xs font-light w-[80px] border-r border-l border-gray-400">Action</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {rows.map((row, index) => (
              <tr key={index}>
                {Object.keys(row).map((field) => (
                  <td key={field} className="border border-gray-400 p-0">
                    <input
                      type="text"
                      value={row[field]}
                      onChange={(e) =>
                        handleChange(index, field, e.target.value)
                      }
                      className="w-full px-1 text-xs outline-none"
                    />
                  </td>
                ))}

                <td className="border text-center border-gray-400 border">
                  <button
                    type="button"
                    onClick={() => deleteRow(index)}
                    className="text-red-500 text-xs"
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default QcTables;
