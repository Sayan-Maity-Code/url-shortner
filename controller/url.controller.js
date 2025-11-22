import { nanoid } from "nanoid";
import url from "../model/url.model.js";
// removed unused imports

const generateshortURL = async (req, res) => {
  const body = req.body;
  if (!body || !body.url) {
    return res
      .status(400)
      .json({ error: "Request body must contain a `url` field" });
  }

  const longUrl = body.url;
  const shortID = nanoid(6);

  try {
    await url.create({
      shorturlid: shortID,
      redirecturl: longUrl,
      clicks: [],
    });

    return res.status(201).json({ id: shortID });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to create short URL" });
  }
};

const getShortID = async (req, res) => {
  const shortID = req.params.shortID;
  try {
    const doc = await url.findOneAndUpdate(
      { shorturlid: shortID },
      { $push: { clicks: { timeStamp: Date.now() } } },
      { new: true }
    );
    if (!doc) {
      return res.status(404).json({ error: "Short URL not found" });
    }
    return res.redirect(doc.redirecturl);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to fetch short URL" });
  }
};

const getAllUrls = async (req, res) => {
  try {
    const urls = await url.find({}).sort({ createdAt: -1 });
    return res.status(200).json(urls);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to fetch URLs" });
  }
};

const getUrlStats = async (req, res) => {
  const shortID = req.params.shortID;
  try {
    const doc = await url.findOne({ shorturlid: shortID });
    if (!doc) {
      return res.status(404).json({ error: "Short URL not found" });
    }
    return res.status(200).json(doc);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to fetch URL stats" });
  }
};

const deleteUrl = async (req, res) => {
  const shortID = req.params.shortID;
  try {
    const doc = await url.findOneAndDelete({ shorturlid: shortID });
    if (!doc) {
      return res.status(404).json({ error: "Short URL not found" });
    }
    return res.status(200).json({ message: "URL deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to delete URL" });
  }
};

export { generateshortURL, getShortID, getAllUrls, getUrlStats, deleteUrl };
