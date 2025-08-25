const axios = require("axios");
const qs = require("qs");
const https = require("https");

const httpsAgent = new https.Agent({ rejectUnauthorized: false });

exports.INTStaffService = class {
  static async getAccess(data) {
    const url = `${process.env.INTEGRATION_ORGANIZATION_TOKEN}:9444/oauth2/token`;

    const body = qs.stringify({
      grant_type: "password",
      username: process.env.INTEGRATION_ORGANIZATION_USERNAME,
      password: process.env.INTEGRATION_ORGANIZATION_PASSWORD,
    });

    try {
      const response = await axios.post(url, body, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: "Basic SUJYRXU4SlBoUklBMTJ0NkpPdFNUV290QllBYTpfMVBPSU1qTHBjVHZRZWdjSU9UQUtmamJZMmth",
        },
        httpsAgent, // SSL tekshiruvini o'chirish
      });

      return response.data;
    } catch (error) {
      console.error(error.message);
      console.error(error.response?.data || error.response, body);
      console.error("Integration person access error".red);
    }
  }

  static async getStaff(data) {
    const token = await this.getAccess();

    if (token) {
      const url = `${process.env.INTEGRATION_ORGANIZATION_INN}:8243/gcp/docrest/v1?=`;
      const body = {
        transaction_id: 3,
        is_consent: "Y",
        sender_pinfl: "12345678901234",
        langId: "1",
        document: "",
        pinpp: data.pinpp,
        is_photo: "Y",
        Sender: "M",
        birth_date: data.birth_date,
      };

      try {
        const response = await axios.post(url, body, {
          headers: {
            Authorization: `Bearer ${token.access_token}`,
            "Content-Type": "application/json",
          },
          httpsAgent,
        });

        return response?.data?.data;
      } catch (error) {
        console.error(error.message);
        console.error(error.response?.data || error.response, body);
        console.error("Integration person error".red);
      }
    }
  }
};
