const { INTSalaryService } = require("../salary/service");
const QRCode = require("qrcode");
const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");
const { createCanvas, Image } = require("canvas");

exports.INTStaffService = class {
  static async getCreditHistory(data) {
    return {
      kreditTarixi: [
        {
          kreditId: 1,
          tashkilot: "Texnomart",
          maqsad: "Maishiy texnika (kir yuvish mashinasi)",
          summa: 8000000,
          valyuta: "UZS",
          olinganSana: "2024-06-15",
          tugashSana: "2025-06-15",
          status: "Aktiv",
          qolganQarz: 3200000,
          tolovlar: [
            { sana: "2024-07-15", miqdor: 800000 },
            { sana: "2024-08-15", miqdor: 800000 },
            { sana: "2024-09-15", miqdor: 800000 },
          ],
        },
        {
          kreditId: 2,
          tashkilot: "Avtosalon UzAuto",
          maqsad: "Lacetti avtomobili xaridi",
          summa: 120000000,
          valyuta: "UZS",
          olinganSana: "2023-03-01",
          tugashSana: "2026-03-01",
          status: "Aktiv",
          qolganQarz: 95000000,
          tolovlar: [
            { sana: "2023-04-01", miqdor: 2500000 },
            { sana: "2023-05-01", miqdor: 2500000 },
            { sana: "2023-06-01", miqdor: 2500000 },
          ],
        },
        {
          kreditId: 3,
          tashkilot: "Ipoteka Bank",
          maqsad: "Uy-joy krediti",
          summa: 300000000,
          valyuta: "UZS",
          olinganSana: "2020-01-10",
          tugashSana: "2040-01-10",
          status: "Yopilgan",
          qolganQarz: 0,
          tolovlar: [
            { sana: "2020-02-10", miqdor: 2500000 },
            { sana: "2021-02-10", miqdor: 2500000 },
            { sana: "2022-02-10", miqdor: 2500000 },
          ],
        },
      ],
    };
  }

  static async creditFormula(data) {
    const history = await this.getCreditHistory(data);

    const salry = await INTSalaryService.getSalary(data);

    // formula

    const qrcode = await this.generateQR(data);

    return { success: true, qrcode };
  }

  static async generateQR(data) {
    try {
      const exportsDir = path.join(process.cwd(), "public", "exports");
      if (!fs.existsSync(exportsDir)) {
        fs.mkdirSync(exportsDir, { recursive: true });
      }

      const timestamp = Date.now();
      const pdfFilename = `credit_report_${timestamp}.pdf`;
      const pdfFilepath = path.join(exportsDir, pdfFilename);

      // Generate PDF with template format
      const doc = new PDFDocument({ margin: 50 });
      const stream = fs.createWriteStream(pdfFilepath);
      doc.pipe(stream);

      // Header - Coat of arms
      const gerbPath = path.join(process.cwd(), "public", "template", "gerb.png");
      if (fs.existsSync(gerbPath)) {
        doc.image(gerbPath, 250, 50, { width: 100, height: 80 });
      } else {
        doc.rect(250, 50, 100, 80).fill('#2c5f41');
        doc.fillColor('white').fontSize(10).text('GERB', 250, 85, { width: 100, align: 'center' });
      }

      // Title
      doc.fillColor('black').fontSize(16).font('Helvetica-Bold');
      doc.text("MA'LUMOTNOMA", 0, 150, { align: 'center' });
      doc.text("YILLIK DAROMAD HAQIDA", 0, 170, { align: 'center' });

      // Subtitle
      doc.fontSize(8).font('Helvetica');
      doc.text("O'ZBEKISTON RESPUBLIKASINING DUK ATARUG TASHIL K ASLI DAHIVO YIL OYVALI TIL", 0, 190, { align: 'center' });
      doc.text("MOLIYAKIV TAHRIMALA XIZMATLARINING NAZORATI OSTIDA FAOLIYAT YURITAYOTGAN SHAXSXLARI", 0, 205, { align: 'center' });
      doc.text("YILLIK DAROMADI HAQIDAGI MA'LUMOTNOMA", 0, 220, { align: 'center' });

      // Table
      const tableTop = 260;
      const tableLeft = 50;
      const colWidths = [80, 60, 60, 70, 70, 60, 80];
      const headers = ["Oy-Yil", "Ishlauc", "Ishlanai", "Ish haqi", "Byudjea", "Kamc", "Summa"];

      // Table header
      doc.rect(tableLeft, tableTop, colWidths.reduce((a, b) => a + b), 20).fill('#f0f0f0');
      doc.fillColor('black').fontSize(8).font('Helvetica-Bold');

      let currentX = tableLeft;
      headers.forEach((header, i) => {
        doc.text(header, currentX, tableTop + 5, { width: colWidths[i], align: 'center' });
        currentX += colWidths[i];
      });

      // Table rows
      const creditHistory = await this.getCreditHistory(data);
      const salaryInfo = await INTSalaryService.getSalary(data);
      
      const months = [
        "Yanvar 2024", "Fevral 2024", "Mart 2024", "Aprel 2024",
        "May 2024", "Iyun 2024", "Iyul 2024", "Avgust 2024",
        "Sentyabr 2024", "Oktyabr 2024", "Noyabr 2024", "Dekabr 2024"
      ];

      doc.font('Helvetica').fontSize(7);
      let currentY = tableTop + 25;
      
      months.forEach((month, index) => {
        const salary = salaryInfo.oylikMaosh || 2500000;
        const rowData = [
          month,
          "30",
          "0.00", 
          "3.00",
          (salary / 1000).toFixed(2),
          "0.00",
          "0.00"
        ];

        currentX = tableLeft;
        rowData.forEach((data, i) => {
          doc.text(data, currentX, currentY, { width: colWidths[i], align: 'center' });
          currentX += colWidths[i];
        });
        currentY += 15;
      });

      // Total row
      doc.rect(tableLeft, currentY, colWidths.reduce((a, b) => a + b), 15).fill('#f0f0f0');
      doc.fillColor('black').font('Helvetica-Bold');
      doc.text("Jami:", tableLeft + 150, currentY + 3);
      doc.text("30 000 000.00", tableLeft + 350, currentY + 3);

      // Footer text
      currentY += 40;
      doc.font('Helvetica').fontSize(7);
      doc.text("Mazkur hujjat O'zbekiston Respublikasi Soliq Qatoni Boshqasi asosima jarpam day berundagan", 50, currentY);
      doc.text("balimajin. Ligalali verifikatsiya hamshada yusaran. Gars v va Rigariga Tribunala sudami mumbjan Duktik", 50, currentY + 12);
      doc.text("tengirga QR kodash ochilgan imususx kirtui vchinasi.", 50, currentY + 24);

      // Generate QR code and add to PDF
      const baseUrl = process.env.BASE_URL || "http://localhost:3000";
      const fileUrl = `${baseUrl}/api/credit/${pdfFilename}`;

      const qrDataUrl = await QRCode.toDataURL(fileUrl, {
        errorCorrectionLevel: "H",
        width: 100,
        margin: 1,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      });

      // Add QR code to PDF
      doc.image(qrDataUrl, 450, currentY, { width: 80, height: 80 });

      doc.end();

      await new Promise((resolve) => {
        stream.on("finish", resolve);
      });

      return {
        success: true,
        filename: pdfFilename,
        filepath: pdfFilepath,
        fileUrl,
        qrCode: qrDataUrl,
        message: "PDF hisoboti QR kod bilan muvaffaqiyatli yaratildi",
      };
    } catch (error) {
      throw new Error("PDF va QR kod yaratishda xatolik yuz berdi: " + error.message);
    }
  }
};
