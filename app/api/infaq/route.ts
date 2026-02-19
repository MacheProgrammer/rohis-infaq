import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";
import { supabaseAdmin } from "@/lib/supabaseServer";
import { cookies } from "next/headers";

// Helper untuk memilih nama tabel
const getTableName = (type: string | null) => {
  return type === "kelas" ? "infaq_kelas" : "infaq_masjid";
};

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const tableName = getTableName(type);

  // Ambil data urut berdasarkan created_at
  const { data, error } = await supabase
    .from(tableName)
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  let totalKeseluruhan = 0;

  const tableData =
    data?.map((item, index) => {
      let jumlahBaris = 0;

      if (type === "kelas") {
        // Logic Tabel Kelas (Hanya ada jumlah_infaq)
        jumlahBaris = Number(item.jumlah_infaq || 0);
      } else {
        // Logic Tabel Masjid (Rohis + Sekolah)
        jumlahBaris =
          Number(item.nominal_rohis || 0) + Number(item.nominal_sekolah || 0);
      }

      totalKeseluruhan += jumlahBaris;

      return {
        no: index + 1,
        ...item,
        jumlah: jumlahBaris, // Field standar untuk frontend
      };
    }) || [];

  return NextResponse.json(
    { tableData, total: totalKeseluruhan },
    { status: 200 },
  );
}

// --- POST (Tambah Data Baru) ---
export async function POST(req: Request) {
  const cookieStore = await cookies();
  const userSession = cookieStore.get("user_session");

  // Jika tidak ada cookie, tolak akses API-nya
  if (!userSession) {
    return NextResponse.json(
      { error: "Akses ditolak. Anda belum login." },
      { status: 401 },
    );
  }

  const body = await req.json();
  const { type, ...payload } = body; // Pisahkan 'type' dari data yang mau disimpan
  const tableName = getTableName(type);

  const { error } = await supabaseAdmin.from(tableName).insert([payload]);

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true }, { status: 200 });
}

// --- PUT (Edit Data) ---
export async function PUT(req: Request) {
  const cookieStore = await cookies();
  const userSession = cookieStore.get("user_session");

  // Jika tidak ada cookie, tolak akses API-nya
  if (!userSession) {
    return NextResponse.json(
      { error: "Akses ditolak. Anda belum login." },
      { status: 401 },
    );
  }

  const body = await req.json();
  const { id, type, ...payload } = body;
  console.log(payload);
  const tableName = getTableName(type);

  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  const { error } = await supabaseAdmin
    .from(tableName)
    .update(payload)
    .eq("id", id);

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true }, { status: 200 });
}
