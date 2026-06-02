import { redisClient } from "../config/redis.js";
import logger from "../utils/logger.js";

class UrlCache {
  async get(shortCode) {
    try {
      if (!redisClient.isOpen) {
        return null;
      }
      return await redisClient.get(shortCode);
    } 
    catch (error) {
      logger.error(`Redis GET failed:${ error.message}`);
      return null;
    }
  }

  async set(shortCode, longUrl) {
    try {
      if (!redisClient.isOpen) {
        return;
      }
      
      await redisClient.set(shortCode, longUrl,
        {
          expiration: 60 * 60 * 24,
        }
      );
    } catch (error) {
      logger.error(`Redis SET failed:${ error.message}`);
    }
  }

  async delete(shortCode) {
    try {
      if (!redisClient.isOpen) {
        return;
      }
      
      await redisClient.del(shortCode);
    } catch (error) {
      logger.error(`Redis DELETE failed:${ error.message}`);
    }
  }
}

export default UrlCache;