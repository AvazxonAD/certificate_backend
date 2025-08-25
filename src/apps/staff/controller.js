const { INTStaffService } = require("./service");

exports.Controller = class {
  static async getStaff(req, res) {
    const result = await INTStaffService.getStaff(req.body);

    return res.success(result, req.t("getSuccess"));
  }
};
