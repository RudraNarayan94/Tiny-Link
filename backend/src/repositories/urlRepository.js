import Url from "../database/models/urlModel.js";

class UrlRepository {
  async create(longUrl, expiresAt = null, ownerId = null) {
    return Url.create({
      longUrl,
      shortCode: "", 
      expiresAt,
      ownerId,
    });
  }

  async findByLongUrl(longUrl) {
    return Url.findOne({ longUrl }).lean();
  }

  async findByOwnerId(ownerId) {
    return Url.find({ ownerId }).lean();
  }

  async findByShortCode(shortCode) {
    return Url.findOne({ shortCode }).lean();
  }

  async updateShortCode(id, shortCode) {
    return Url.findByIdAndUpdate(
      id,
      { shortCode },
      { returnDocument: "after" }
    );
  }

  async incrementClicks(shortCode) {
    return Url.findOneAndUpdate(
      { shortCode },
      {
        $inc: { clickCount: 1 },
        $set: {
          lastAccessedAt: new Date(),
        },
      },
      { 
        returnDocument: "after",
        projection: {
          shortCode: 1,
          clickCount: 1,
          lastAccessedAt: 1,
        },
      }
    ).lean();
  }

  async findAnalytics(shortCode) {
    return Url.findOne(
      { shortCode },
      {
        _id: 0,
        shortCode: 1,
        longUrl: 1,
        clickCount: 1,
        createdAt: 1,
        lastAccessedAt: 1,
      }
    ).lean();
  }
}

export default UrlRepository;