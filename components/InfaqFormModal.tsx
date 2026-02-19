"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner"; // Import toast dari sonner

interface Props {
  isOpen: boolean;
  onClose: () => void;
  mode: "add" | "edit";
  type: "masjid" | "kelas";
  initialData?: any;
}

export default function InfaqFormModal({
  isOpen,
  onClose,
  mode,
  type,
  initialData,
}: Props) {
  const router = useRouter();

  // State form
  const [formData, setFormData] = useState({
    id: "",
    tanggal_display: "",
    nominal_rohis: 0,
    nominal_sekolah: 0,
    jumlah_infaq: 0,
  });

  // Reset form saat modal dibuka/tutup
  useEffect(() => {
    if (isOpen) {
      if (mode === "edit" && initialData) {
        setFormData({
          id: initialData.id,
          tanggal_display: initialData.tanggal_display,
          nominal_rohis: initialData.nominal_rohis || 0,
          nominal_sekolah: initialData.nominal_sekolah || 0,
          jumlah_infaq: initialData.jumlah || 0,
        });
      } else {
        // Reset jika mode Add
        setFormData({
          id: "",
          tanggal_display: "",
          nominal_rohis: 0,
          nominal_sekolah: 0,
          jumlah_infaq: 0,
        });
      }
    }
  }, [isOpen, mode, initialData]);

  const handleSubmit = async () => {
    // Validasi sederhana (opsional)
    if (!formData.tanggal_display) {
      toast.error("Tanggal wajib diisi!");
      return;
    }

    const method = mode === "add" ? "POST" : "PUT";

    const payload: any = {
      type,
      tanggal_display: formData.tanggal_display,
    };

    if (mode === "edit") {
      payload.id = formData.id;
    }

    if (type === "masjid") {
      payload.nominal_rohis = formData.nominal_rohis;
      payload.nominal_sekolah = formData.nominal_sekolah;
    } else {
      payload.jumlah_infaq = formData.jumlah_infaq;
    }

    const promise = fetch("/api/infaq", {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then(async (res) => {
      if (!res.ok) throw new Error("Gagal menyimpan");
      return res.json();
    });

    toast.promise(promise, {
      loading: "Sedang menyimpan data...",
      success: (data) => {
        router.refresh();
        onClose();
        return mode === "add"
          ? "Data berhasil ditambahkan!"
          : "Data berhasil diperbarui!";
      },
      error: (err) => `Error: ${err.message}`,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {mode === "add" ? "Tambah Data" : "Edit Data"}{" "}
            {type === "masjid" ? "Masjid" : "Kelas"}
          </DialogTitle>
          <DialogDescription>
            Pastikan data yang dimasukkan sudah benar sesuai laporan fisik.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="tanggal">Tanggal</Label>
            <Input
              id="tanggal"
              value={formData.tanggal_display}
              onChange={(e) =>
                setFormData({ ...formData, tanggal_display: e.target.value })
              }
              placeholder="Contoh: November 29, 2026"
            />
          </div>

          {type === "masjid" ? (
            <>
              <div className="grid gap-2">
                <Label htmlFor="rohis">Nominal ROHIS</Label>
                <Input
                  id="rohis"
                  type="number"
                  value={formData.nominal_rohis}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      nominal_rohis: Number(e.target.value),
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="sekolah">Nominal Sekolah</Label>
                <Input
                  id="sekolah"
                  type="number"
                  value={formData.nominal_sekolah}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      nominal_sekolah: Number(e.target.value),
                    })
                  }
                />
              </div>
            </>
          ) : (
            <div className="grid gap-2">
              <Label htmlFor="jumlah">Jumlah Infaq</Label>
              <Input
                id="jumlah"
                type="number"
                value={formData.jumlah_infaq}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    jumlah_infaq: Number(e.target.value),
                  })
                }
              />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={handleSubmit}>Simpan</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
