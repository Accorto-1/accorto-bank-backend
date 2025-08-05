exports.login = async (req, res) => {
  const { username, password } = req.body;
  try {
    if (username === "admin" && password === "123456") {
      return res.json({ success: true, token: "mock-token" });
    }
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  } catch {
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
