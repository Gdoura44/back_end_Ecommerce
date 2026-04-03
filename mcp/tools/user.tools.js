const axios = require("axios");
const { z } = require("zod");
const API_USER = process.env.ECOM_API + "/users"; // Base URL de l'API, configurable
module.exports = (server) => {
  server.tool(
    "ecom_getUsers",
    "Récupérer tous les utilisateurs depuis l'API ",
    {},
    async () => {
      try {
        // call  endpoint
        const res = await axios.get(API_USER);
        const users = res.data;
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({ ok: true, data: users }, null, 2),
            },
          ],
        };
      } catch (err) {
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  ok: false,
                  message: "API  error",
                  error: err?.response?.data || err?.message || String(err),
                },
                null,
                2,
              ),
            },
          ],
        };
      }
    },
  );

  server.tool(
    "ecom_getUserByEmail",
    "Récupérer un utilisateur par son adresse e-mail depuis l'API",
    { email: z.string().email().describe("Email de l'utilisateur") }, // pas de schema input pour compatibilité maximale MCP

    async ({ email }) => {
      try {
        // ✅ POST avec body
        const response = await axios.post(API_USER + "/email", { email });

        const data = response.data;

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({ ok: true, data }, null, 2),
            },
          ],
        };
      } catch (err) {
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  ok: false,
                  message: "API error",
                  error: err?.response?.data || err?.message || String(err),
                },
                null,
                2,
              ),
            },
          ],
        };
      }
    },
  );

  server.tool(
    "ecom_Insertion_user",
    "Insérer un nouvel utilisateur dans l'API",
    {
      email: z.string(),
      password: z.string(),
      firstname: z.string(),
      lastname: z.string(),
      avatar: z.string().optional(),
    },
    async ({ email, password, firstname, lastname, avatar }) => {
      try {
        const body = {
          email,
          password,
          firstname,
          lastname,
          avatar,
        };

        const response = await axios.post(API_USER + "/register", body);

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  ok: true,
                  data: response.data,
                },
                null,
                2,
              ),
            },
          ],
        };
      } catch (err) {
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  ok: false,
                  message: "API error",
                  status: err?.response?.status,
                  error: err?.response?.data || err.message,
                },
                null,
                2,
              ),
            },
          ],
        };
      }
    },
  );
};
