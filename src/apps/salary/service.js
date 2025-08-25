exports.INTSalaryService = class {
  static async getSalary(data) {
    return {
      income: {
        month: "2025-08",
        salary: 6000000,
        bonus: 1200000,
        extra: 500000,
        total: 7700000,
        currency: "UZS",
      },
    };
  }
};
