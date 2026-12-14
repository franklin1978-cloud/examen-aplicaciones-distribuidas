const { Model } = require("objection");

class Pais extends Model {
  static get tableName() {
    return "pais";
  }

  static get idColumn() {
    return "id";
  }
}

module.exports = Pais;
