const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

function generateId() {
  return new mongoose.Types.ObjectId().toString();
}

class QueryChain {
  constructor(data, populateFn = null) {
    this._data = Array.isArray(data) ? [...data] : [];
    this._populateFields = [];
    this._sortField = null;
    this._sortOrder = 1;
    this._skipCount = 0;
    this._limitCount = null;
    this._populateFn = populateFn;
  }

  sort(sortObj) {
    if (typeof sortObj === 'object' && sortObj !== null) {
      const keys = Object.keys(sortObj);
      if (keys.length > 0) {
        this._sortField = keys[0];
        this._sortOrder = sortObj[keys[0]] === -1 || sortObj[keys[0]] === 'desc' ? -1 : 1;
      }
    } else if (typeof sortObj === 'string') {
      if (sortObj.startsWith('-')) {
        this._sortField = sortObj.substring(1);
        this._sortOrder = -1;
      } else {
        this._sortField = sortObj;
        this._sortOrder = 1;
      }
    }
    return this;
  }

  skip(n) {
    this._skipCount = Math.max(0, parseInt(n, 10) || 0);
    return this;
  }

  limit(n) {
    this._limitCount = Math.max(0, parseInt(n, 10) || 0);
    return this;
  }

  populate(field, select) {
    this._populateFields.push({ field, select });
    return this;
  }

  select() {
    return this;
  }

  lean() {
    return this;
  }

  async exec() {
    let result = [...this._data];

    // Sorting
    if (this._sortField) {
      result.sort((a, b) => {
        const valA = a[this._sortField];
        const valB = b[this._sortField];
        if (valA === undefined) return 1;
        if (valB === undefined) return -1;
        if (valA < valB) return -1 * this._sortOrder;
        if (valA > valB) return 1 * this._sortOrder;
        return 0;
      });
    }

    // Skip & Limit
    if (this._skipCount > 0) {
      result = result.slice(this._skipCount);
    }
    if (this._limitCount !== null) {
      result = result.slice(0, this._limitCount);
    }

    // Populate
    if (this._populateFn && this._populateFields.length > 0) {
      for (let item of result) {
        for (let pop of this._populateFields) {
          await this._populateFn(item, pop.field, pop.select);
        }
      }
    }

    return result;
  }

  then(resolve, reject) {
    return this.exec().then(resolve, reject);
  }
}

class JsonCollection {
  constructor(name) {
    this.name = name;
    this.filePath = path.join(dataDir, `${name}.json`);
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify([], null, 2), 'utf-8');
    }
  }

  _read() {
    try {
      const content = fs.readFileSync(this.filePath, 'utf-8');
      return JSON.parse(content || '[]');
    } catch (err) {
      return [];
    }
  }

  _write(data) {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
  }

  _match(item, query) {
    if (!query || Object.keys(query).length === 0) return true;

    for (let key of Object.keys(query)) {
      if (key === '$or' && Array.isArray(query.$or)) {
        const matchedOr = query.$or.some(subQuery => this._match(item, subQuery));
        if (!matchedOr) return false;
        continue;
      }

      if (key === '$and' && Array.isArray(query.$and)) {
        const matchedAnd = query.$and.every(subQuery => this._match(item, subQuery));
        if (!matchedAnd) return false;
        continue;
      }

      const qVal = query[key];
      const itemVal = item[key];

      if (qVal && typeof qVal === 'object' && !Array.isArray(qVal) && !(qVal instanceof RegExp)) {
        // Operators like $regex, $in, $ne, $gte, $lte
        if (qVal.$regex) {
          const flags = qVal.$options || '';
          const regex = new RegExp(qVal.$regex, flags);
          if (!regex.test(String(itemVal || ''))) return false;
        }
        if (qVal.$in && Array.isArray(qVal.$in)) {
          if (!qVal.$in.map(String).includes(String(itemVal))) return false;
        }
        if (qVal.$ne !== undefined) {
          if (String(itemVal) === String(qVal.$ne)) return false;
        }
        if (qVal.$gte !== undefined) {
          if (itemVal < qVal.$gte) return false;
        }
        if (qVal.$lte !== undefined) {
          if (itemVal > qVal.$lte) return false;
        }
      } else if (qVal instanceof RegExp) {
        if (!qVal.test(String(itemVal || ''))) return false;
      } else {
        if (String(itemVal) !== String(qVal)) return false;
      }
    }
    return true;
  }

  find(query = {}) {
    const list = this._read().filter(item => this._match(item, query));
    return new QueryChain(list, (item, field) => this._populate(item, field));
  }

  async findOne(query = {}) {
    const list = this._read();
    const item = list.find(it => this._match(it, query));
    return item ? { ...item } : null;
  }

  async findById(id) {
    if (!id) return null;
    const list = this._read();
    const item = list.find(it => String(it._id) === String(id) || String(it.id) === String(id));
    return item ? { ...item } : null;
  }

  async create(data) {
    const list = this._read();
    const now = new Date().toISOString();
    const doc = {
      _id: generateId(),
      ...data,
      createdAt: data.createdAt || now,
      updatedAt: data.updatedAt || now,
    };
    list.unshift(doc);
    this._write(list);
    return { ...doc };
  }

  async insertMany(docs) {
    const list = this._read();
    const now = new Date().toISOString();
    const created = docs.map(d => ({
      _id: d._id || generateId(),
      ...d,
      createdAt: d.createdAt || now,
      updatedAt: d.updatedAt || now,
    }));
    list.push(...created);
    this._write(list);
    return created;
  }

  async findByIdAndUpdate(id, update, options = {}) {
    const list = this._read();
    const index = list.findIndex(it => String(it._id) === String(id) || String(it.id) === String(id));
    if (index === -1) {
      if (options.upsert) {
        return this.create({ _id: id, ...update });
      }
      return null;
    }

    const current = list[index];
    const updated = {
      ...current,
      ...update,
      _id: current._id,
      updatedAt: new Date().toISOString(),
    };
    list[index] = updated;
    this._write(list);
    return { ...updated };
  }

  async findByIdAndDelete(id) {
    const list = this._read();
    const index = list.findIndex(it => String(it._id) === String(id) || String(it.id) === String(id));
    if (index === -1) return null;
    const deleted = list.splice(index, 1)[0];
    this._write(list);
    return deleted;
  }

  async deleteMany(query = {}) {
    const list = this._read();
    const remaining = list.filter(item => !this._match(item, query));
    this._write(remaining);
    return { deletedCount: list.length - remaining.length };
  }

  async countDocuments(query = {}) {
    const list = this._read();
    return list.filter(item => this._match(item, query)).length;
  }

  async _populate(item, field) {
    // Populate foreign key relations if needed
    return item;
  }
}

const collections = {};

function getStore(name, mongooseModel) {
  return {
    async find(query) {
      if (mongoose.connection.readyState === 1 && mongooseModel) {
        return mongooseModel.find(query);
      }
      if (!collections[name]) collections[name] = new JsonCollection(name);
      return collections[name].find(query);
    },
    async findOne(query) {
      if (mongoose.connection.readyState === 1 && mongooseModel) {
        return mongooseModel.findOne(query);
      }
      if (!collections[name]) collections[name] = new JsonCollection(name);
      return collections[name].findOne(query);
    },
    async findById(id) {
      if (mongoose.connection.readyState === 1 && mongooseModel) {
        return mongooseModel.findById(id);
      }
      if (!collections[name]) collections[name] = new JsonCollection(name);
      return collections[name].findById(id);
    },
    async create(data) {
      if (mongoose.connection.readyState === 1 && mongooseModel) {
        return mongooseModel.create(data);
      }
      if (!collections[name]) collections[name] = new JsonCollection(name);
      return collections[name].create(data);
    },
    async insertMany(docs) {
      if (mongoose.connection.readyState === 1 && mongooseModel) {
        return mongooseModel.insertMany(docs);
      }
      if (!collections[name]) collections[name] = new JsonCollection(name);
      return collections[name].insertMany(docs);
    },
    async findByIdAndUpdate(id, update, options) {
      if (mongoose.connection.readyState === 1 && mongooseModel) {
        return mongooseModel.findByIdAndUpdate(id, update, { new: true, ...options });
      }
      if (!collections[name]) collections[name] = new JsonCollection(name);
      return collections[name].findByIdAndUpdate(id, update, options);
    },
    async findByIdAndDelete(id) {
      if (mongoose.connection.readyState === 1 && mongooseModel) {
        return mongooseModel.findByIdAndDelete(id);
      }
      if (!collections[name]) collections[name] = new JsonCollection(name);
      return collections[name].findByIdAndDelete(id);
    },
    async deleteMany(query) {
      if (mongoose.connection.readyState === 1 && mongooseModel) {
        return mongooseModel.deleteMany(query);
      }
      if (!collections[name]) collections[name] = new JsonCollection(name);
      return collections[name].deleteMany(query);
    },
    async countDocuments(query) {
      if (mongoose.connection.readyState === 1 && mongooseModel) {
        return mongooseModel.countDocuments(query);
      }
      if (!collections[name]) collections[name] = new JsonCollection(name);
      return collections[name].countDocuments(query);
    }
  };
}

module.exports = { getStore, generateId };
