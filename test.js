//Test API authentication and usage
require("dotenv").config();

const BASE_URL = "https://api.fortyguard.com";

async function testAPI() {
  try {
    const response = await fetch(
      `${BASE_URL}/v1/system/fetch-api-key-usage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          api_key: process.env.FORTYGUARD_API_KEY
        })
      }
    );

    const data = await response.json();

    console.log("Status Code:", response.status);
    console.log("Response:", JSON.stringify(data, null, 2));

  } catch (error) {
    console.error("API Error:", error.message);
  }
}

testAPI();
