import express from "express";
import History from "../models/History.js";

const router = express.Router();

router.get("/", async (req, res) => {
  if (!req.session || !req.session.loggedIn) {
    return res.status(401).json({ history: [] });
  }

  try {
    const history = await History.find({
      email: req.session.email,
    }).sort({ createdAt: -1 });

    res.json({ history });
  } catch (err) {
    res.status(500).json({ history: [] });
  }
});

export default router;
