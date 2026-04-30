const redisClient = require('../config/redis'); // Nomor 3 CS8 (ambil redis)
const UserService = require('../services/user.service');
const { AppError } = require('../middleware/errorHandler');

class UserController {
  static async register(req, res, next) {
    try {
      const { name, username, email, phone, password } = req.body;
      const user = await UserService.register({ name, username, email, phone, password });
      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        payload: user,
      });
    } catch (error) {
      next(error);
    }
  }

  static async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const { token, user } = await UserService.login(email, password);
      res.status(200).json({
        success: true,
        message: 'Login successful',
        payload: user,
      });
    } catch (error) {
      next(error);
    }
  }

  // Nomor 2 CS8 (controller caching Redis)
  static async getUserByEmail(req, res, next) {
    try {
      const email = req.params.email;

      const cachedUser = await redisClient.get(email);

      if (cachedUser) {
        return res.status(200).json({
          success: true,
          message: 'CACHE HIT (dari Redis)',
          payload: JSON.parse(cachedUser),
        });
      }

      const user = await UserService.getUserByEmail(email);

      await redisClient.setEx(email, 60, JSON.stringify(user));

      res.status(200).json({
        success: true,
        message: 'CACHE MISS (dari DB)',
        payload: user,
      });

    } catch (error) {
      next(error);
    }
  }

  static async updateProfile(req, res, next) {
  try {
    const { id, name, username, email, phone, password, balance } = req.body;

    const updatedUser = await UserService.updateProfile(id, { name, username, email, phone, password, balance });

    // Nomor 3 CS8 (hapus cache setelah update)
    await redisClient.del(`user:${updatedUser.email}`);

    res.status(200).json({
      success: true,
      message: 'User updated successfully (cache cleared)',
      payload: updatedUser,
    });
  } catch (error) {
    next(error);
  }
}

  static async getTransactionHistory(req, res, next) {
    try {
      const userId = req.user.userId;
      const history = await UserService.getTransactionHistory(userId);
      res.status(200).json({
        success: true,
        message: 'Transaction history retrieved',
        payload: history,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getTotalSpent(req, res, next) {
    try {
      const userId = req.user.userId;
      const totalSpent = await UserService.getTotalSpent(userId);
      res.status(200).json({
        success: true,
        message: 'Total spent retrieved',
        payload: { total_spent: totalSpent },
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = UserController;
