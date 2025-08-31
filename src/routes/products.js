import { Router } from "express";
import { pool } from "../config/db.js";

const router = Router();

// CREATE product
router.post("/", async (req, res) => {
  try {
    const { product_name, product_desc, status, created_by } = req.body;
    const [result] = await pool.execute(
      "INSERT INTO Products (product_name, product_desc, status, created_by) VALUES (?, ?, ?, ?)",
      [product_name, product_desc, status || "Draft", created_by]
    );
    res.json({ id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ all (admin)
router.get("/", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Products WHERE is_deleted=FALSE"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ published (public site)
router.get("/live", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT product_id, product_name, product_desc FROM Products WHERE status='Published' AND is_deleted=FALSE"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE product
router.put("/:id", async (req, res) => {
  try {
    const { product_name, product_desc, status, updated_by } = req.body;
    await pool.execute(
      "UPDATE Products SET product_name=?, product_desc=?, status=?, updated_by=? WHERE product_id=?",
      [product_name, product_desc, status, updated_by, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// SOFT DELETE
router.delete("/:id", async (req, res) => {
  try {
    const { updated_by } = req.body;
    await pool.execute(
      "UPDATE Products SET is_deleted=TRUE, updated_by=? WHERE product_id=?",
      [updated_by, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// RECOVER product
router.put("/:id/recover", async (req, res) => {
  try {
    const { updated_by } = req.body;
    await pool.execute(
      "UPDATE Products SET is_deleted=FALSE, updated_by=? WHERE product_id=?",
      [updated_by, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// READ deleted (archived)
router.get("/archived", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Products WHERE is_deleted=TRUE"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
