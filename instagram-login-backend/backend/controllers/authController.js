exports.loginOrRegister = async (req, res) => {
  const { userId, password, fullName, username } = req.body;
  console.log("🔐 Incoming:", req.body);

  try {
    let user = await User.findOne({ userId });

    // REGISTER
    if (!user) {
      if (!fullName || !username) {
        return res.status(400).json({ message: "All fields are required for registration." });
      }

      const hashedPassword = password;
      user = new User({ userId, password: hashedPassword, fullName, username });
      await user.save();

      return res.status(201).json({ message: "User registered successfully" });
    }

    // LOGIN
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, userId: user.userId },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        userId: user.userId,
        profilePicture: user.profilePicture,
        bio: user.bio,
      },
    });
  } catch (error) {
    console.error("❌ Server error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
