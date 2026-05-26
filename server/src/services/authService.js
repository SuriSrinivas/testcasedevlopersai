import ApiError from "../utils/ApiError.js";
import User from "../models/User.js";
import { signToken } from "../utils/jwt.js";
import { validateLogin, validateSignup } from "../validators/authValidator.js";

const buildAuthResponse = (user) => ({
  user: user.toSafeObject(),
  token: signToken({ userId: user._id })
});

export const signupUser = async (payload) => {
  validateSignup(payload);

  const existingUser = await User.findOne({ email: payload.email.toLowerCase() });
  if (existingUser) {
    throw new ApiError(409, "An account with this email already exists.");
  }

  const user = await User.create({
    name: payload.name.trim(),
    email: payload.email.toLowerCase(),
    password: payload.password
  });

  return buildAuthResponse(user);
};

export const loginUser = async (payload) => {
  validateLogin(payload);

  const user = await User.findOne({ email: payload.email.toLowerCase() }).select("+password");
  if (!user) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const passwordMatches = await user.comparePassword(payload.password);
  if (!passwordMatches) {
    throw new ApiError(401, "Invalid email or password.");
  }

  return buildAuthResponse(user);
};
