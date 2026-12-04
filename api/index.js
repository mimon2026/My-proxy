export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json({ message: "Wakili khdem!" });
  }
  return res.status(200).json({ ok: true });
}
