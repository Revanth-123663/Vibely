exports.upload = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' })
    // Return a simple accessible URL for the uploaded file
    const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`
    res.json({ url })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
