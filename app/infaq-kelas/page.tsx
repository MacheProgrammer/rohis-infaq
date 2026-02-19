import InfaqButton from "@/components/infaqButton";
import TableData from "@/components/TableData";

export const dynamic = "force-dynamic";
export default async function Home() {
  const data = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/infaq?type=kelas`,
  ).then((a) => a.json());

  return (
    <div className="h-dvh">
      <div className="mx-auto mt-5 w-4/5 max-w-2xl">
        <h3 className="text-primary text-center text-2xl font-bold">
          JUMLAH INFAQ KELAS PUSPANEGARA TAHUN 2025/2026
        </h3>
        <InfaqButton />
        <TableData data={data} classname="mt-5" type="kelas" />
      </div>
    </div>
  );
}
