import express from "express";
import {
  generateshortURL,
  getShortID,
  getAllUrls,
  getUrlStats,
  deleteUrl,
} from "../controller/url.controller.js";

const router = express.Router();

router.post("/", generateshortURL);
router.get("/all", getAllUrls);
router.get("/stats/:shortID", getUrlStats);
router.delete("/:shortID", deleteUrl);
router.get("/:shortID", getShortID);

export default router;
