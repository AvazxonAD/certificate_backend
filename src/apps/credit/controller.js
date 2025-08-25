const { INTStaffService } = require("./service");
const path = require("path");
const fs = require("fs");

exports.Controller = class {
  static async getCreditHistory(req, res) {
    const result = await INTStaffService.getCreditHistory(req.body);

    return res.success(result, req.t("getSuccess"));
  }

  static async creditFormula(req, res) {
    const result = await INTStaffService.creditFormula(req.body);

    return res.success(result, req.t("getSuccess"));
  }

  static async downloadFile(req, res) {
    try {
      const { filename } = req.params;
      const filepath = path.join(process.cwd(), "public", "exports", filename);

      if (!fs.existsSync(filepath)) {
        return res.status(404).json({ error: "File not found" });
      }

      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `inline; filename="${filename}"`);

      const fileStream = fs.createReadStream(filepath);
      fileStream.pipe(res);
    } catch (error) {
      return res.status(500).json({ error: "Failed to serve file" });
    }
  }
};
