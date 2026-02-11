// models/userModel.js

let users = [];

const userModel = {
  getAll: () => users,

  add: (user) => {
    users.push(user);
    return user;
  },

  getById: (id) => users.find(u => u.id === id),

  update: (id, updatedUser) => {
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
      users[index] = { id, ...updatedUser };
      return users[index];
    }
    return null;
  },

  delete: (id) => {
    const lengthBefore = users.length;
    users = users.filter(u => u.id !== id);
    return users.length !== lengthBefore;
  }
};

module.exports = userModel;
