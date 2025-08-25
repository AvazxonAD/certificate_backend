const { INTSalaryService } = require("./service");

exports.Controller = class {
  static async getSalary(req, res) {
    const result = await INTSalaryService.getSalary(req.body);

    return res.success(result, req.t("getSuccess"));
  }
};
