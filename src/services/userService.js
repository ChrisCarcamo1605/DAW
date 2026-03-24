import { pool } from "../db.js";

export const getUsers = async (req, res) => {
  try {
    const result = await pool.query("select * from users")
    res.status(201).json({
        status:200,
        message: `Operacion exitosa`,
        data: result.rows
    })
  } catch (e) {
    res.status(500).json({
      error: e.message,
    });
  }
};

export default getUsers;

