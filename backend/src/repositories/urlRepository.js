import Url from "../database/models/urlModel.js";

class UrlRepository {
  async create(longUrl) {
    return Url.create({
      longUrl,
      shortCode: "", 
    });
  }

  async findByLongUrl(longUrl) {
    return Url.findOne({ longUrl });
  }

  async findByShortCode(shortCode) {
    return Url.findOne({ shortCode });
  }

  async updateShortCode(id, shortCode) {
    return Url.findByIdAndUpdate(
      id,
      { shortCode },
      { new: true }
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
      { new: true }
    );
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
    );
  }
}

export default UrlRepository;