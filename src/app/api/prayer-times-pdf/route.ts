import { NextRequest } from "next/server";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { fetchMonthTimings } from "@/lib/aladhan";
import { getFallbackMonth } from "@/lib/fallbackPrayerTimes";
import { siteConfig } from "@/lib/siteConfig";
import type { DayTimings } from "@/lib/aladhan";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const monthParam = searchParams.get("month");
    const yearParam = searchParams.get("year");
    const now = new Date();
    const month = monthParam ? parseInt(monthParam, 10) : now.getMonth() + 1;
    const year = yearParam ? parseInt(yearParam, 10) : now.getFullYear();

    if (Number.isNaN(month) || Number.isNaN(year) || month < 1 || month > 12) {
      return new Response("Invalid month or year", { status: 400 });
    }

    let monthData: DayTimings[] = await fetchMonthTimings(month, year);
    if (monthData.length === 0) monthData = getFallbackMonth(month, year);

    const monthName = new Date(year, month - 1).toLocaleString("default", { month: "long" });
    const title = `${monthName} ${year}`;

    const doc = new jsPDF({ format: "a4", unit: "mm" });
    const margin = 14;
    let y = 16;

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text(siteConfig.masjidName, margin, y);
    y += 7;

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(siteConfig.trustName, margin, y);
    y += 6;

    doc.setFontSize(9);
    doc.text(`Address: ${siteConfig.address}`, margin, y);
    y += 5;
    doc.text(siteConfig.addressJa, margin, y);
    y += 5;
    doc.text(`Contact: ${siteConfig.whatsappDisplay}`, margin, y);
    y += 5;
    doc.text(`Jumu'ah (Friday) Adhan: ${siteConfig.jummahTime}`, margin, y);
    y += 10;

    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text(`Prayer Times — ${title}`, margin, y);
    y += 10;

    const headers = [["Day", "Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"]];
    const body = monthData.map((row) => [
      String(row.day),
      row.Fajr,
      row.Dhuhr,
      row.Asr,
      row.Maghrib,
      row.Isha,
    ]);

    autoTable(doc, {
      head: headers,
      body,
      startY: y,
      margin: { left: margin, right: margin },
      theme: "grid",
      headStyles: { fillColor: [15, 118, 110], textColor: 255 },
      styles: { fontSize: 8 },
      columnStyles: {
        0: { cellWidth: 12 },
        1: { cellWidth: 28 },
        2: { cellWidth: 28 },
        3: { cellWidth: 28 },
        4: { cellWidth: 28 },
        5: { cellWidth: 28 },
      },
    });

    const output = doc.output("arraybuffer");
    const pdfBuffer = Buffer.from(output as ArrayBuffer);
    const filename = `MalikDinar-Masjid-Prayer-Times-${monthName}-${year}.pdf`;

    return new Response(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Length": String(pdfBuffer.length),
      },
    });
  } catch (err) {
    console.error("prayer-times-pdf error:", err);
    return new Response("Failed to generate PDF", { status: 500 });
  }
}
