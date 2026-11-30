import { sequelize } from '../config/db.js';
import Post from './Post.js';
import User from './User.js';

User.hasMany(Post, {
  foreignKey: {
    name: 'userId',
    allowNull: false
  },
  onDelete: 'CASCADE',
});

Post.belongsTo(User, {
  foreignKey: {
    name: 'userId',
    allowNull: false
  },
});

export { sequelize, User, Post };
