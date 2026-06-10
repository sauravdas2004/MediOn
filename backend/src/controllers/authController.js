import {
  registerUserService,
  loginUserService,
  getCurrentUserService,
} from "../services/authService.js";

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        msg: "Please enter all fields",
      });
    }

    const data = await registerUserService({
      name,
      email,
      password,
    });

    res.status(201).json(data);
  } catch (error) {
    console.error("Register Error:", error);

    res.status(400).json({
      error: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        msg: "Please enter all fields",
      });
    }

    const data = await loginUserService(email, password);

    res.json(data);
  } catch (error) {
    console.error("Login Error:", error);

    res.status(400).json({
      error: error.message,
    });
  }
};

const getCurrentUser = async (req, res) => {
  try {
    const user = await getCurrentUserService(req.user.id);

    res.json(user);
  } catch (error) {
    console.error("Get Current User Error:", error);

    res.status(500).json({
      error: "Server error",
    });
  }
};

export {
  registerUser,
  loginUser,
  getCurrentUser,
};
