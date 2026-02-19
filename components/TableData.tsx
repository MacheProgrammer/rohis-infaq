"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatRupiah } from "@/lib/utils";
import { FaPlusCircle } from "react-icons/fa";
import { HiPencilSquare } from "react-icons/hi2";
import InfaqFormModal from "./InfaqFormModal";
import { TableInfaqMasjid } from "@/types";

interface Props {
  data: { tableData: TableInfaqMasjid[]; total: number };
  type: "masjid" | "kelas";
  classname?: string;
}

export default function TableData({ data, type, classname }: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const handleEdit = (item: any) => {
    setSelectedItem(item);
    setModalMode("edit");
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setSelectedItem(null);
    setModalMode("add");
    setIsModalOpen(true);
  };

  return (
    <>
      <Table className={`border ${classname}`}>
        <TableHeader>
          {type === "masjid" ? (
            /* HEADER MASJID */
            <>
              <TableRow>
                <TableHead
                  rowSpan={2}
                  className="w-[10%] border-x border-r text-center align-middle font-bold"
                >
                  No
                </TableHead>
                <TableHead
                  rowSpan={2}
                  className="w-[23%] border-x border-r text-center align-middle font-bold"
                >
                  Tanggal
                </TableHead>
                <TableHead
                  colSpan={2}
                  className="w-[39%] border-x border-r border-b text-center font-bold"
                >
                  Nominal
                </TableHead>
                <TableHead
                  rowSpan={2}
                  className="w-[20%] border-x text-center align-middle font-bold"
                >
                  Jumlah
                </TableHead>
                <TableHead
                  rowSpan={2}
                  className="w-[8%] border-x text-center align-middle font-bold"
                >
                  Edit
                </TableHead>
              </TableRow>
              <TableRow>
                <TableHead className="border-x border-r text-center font-bold">
                  ROHIS
                </TableHead>
                <TableHead className="border-x border-r text-center font-bold">
                  Sekolah
                </TableHead>
              </TableRow>
            </>
          ) : (
            /* HEADER KELAS */
            <TableRow>
              <TableHead className="w-[10%] border-x border-r text-center font-bold">
                No
              </TableHead>
              <TableHead className="w-[30%]border-x border-r text-center font-bold">
                Tanggal
              </TableHead>
              <TableHead className="w-[50%] border-x text-center font-bold">
                Jumlah Infaq
              </TableHead>
              <TableHead className="w-[10%] border-x text-center font-bold">
                Edit
              </TableHead>
            </TableRow>
          )}
        </TableHeader>

        <TableBody>
          {data.tableData.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="border-x text-center">{item.no}</TableCell>
              <TableCell className="border-x text-center">
                {item.tanggal_display}
              </TableCell>

              {type === "masjid" ? (
                <>
                  <TableCell className="border-x text-right">
                    {formatRupiah(item.nominal_rohis)}
                  </TableCell>
                  <TableCell className="border-x text-right">
                    {formatRupiah(item.nominal_sekolah)}
                  </TableCell>
                  <TableCell className="border-x text-right">
                    {formatRupiah(item.jumlah)}
                  </TableCell>
                </>
              ) : (
                <TableCell className="border-x text-right">
                  {formatRupiah(item.jumlah)}
                </TableCell>
              )}

              <TableCell className="border-x text-center text-2xl">
                <button
                  onClick={() => handleEdit(item)}
                  className="hover:text-sidebar-primary transition"
                >
                  <HiPencilSquare className="mx-auto" />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>

        <TableFooter>
          <TableRow>
            {type === "masjid" ? (
              <>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell className="border-r text-right font-bold">
                  TOTAL
                </TableCell>
                <TableCell className="text-right font-bold">
                  {formatRupiah(data.total)}
                </TableCell>
              </>
            ) : (
              <>
                <TableCell></TableCell>
                <TableCell className="border-r text-right font-bold">
                  TOTAL
                </TableCell>
                <TableCell className="text-right font-bold">
                  {formatRupiah(data.total)}
                </TableCell>
              </>
            )}

            <TableCell
              className="hover:text-chart-2 cursor-pointer border-x text-center text-2xl"
              onClick={handleAdd}
            >
              <FaPlusCircle className="mx-auto" />
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>

      <InfaqFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        mode={modalMode}
        type={type}
        initialData={selectedItem}
      />
    </>
  );
}
