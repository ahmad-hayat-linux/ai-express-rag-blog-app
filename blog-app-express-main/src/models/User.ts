import bcrypt from 'bcrypt';
import { DataTypes } from 'sequelize';

import { sequelize } from '../config/db.js';
import type { UserInstance } from '../types.js';

const SALT_ROUNDS = 10;

const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  return bcrypt.hash(password, salt);
};

const User = sequelize.define<UserInstance>('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
  },
}, {
  timestamps: true, // manages createdAt and updatedAt automatically
  hooks: {
    // Hash the password BEFORE the user is created in the database
    beforeCreate: async (user) => {
      if (user.password) {
        user.password = await hashPassword(user.password);
      }
    },
    // Also hash on user update (e.g. password reset)
    beforeUpdate: async (user) => {
      if (user.changed('password')) {
        user.password = await hashPassword(user.password);
      }
    }
  }
});

// A regular function (not an arrow) is required here so `this` is bound to the model instance.
Object.assign(User.prototype, {
  validPassword: async function (this: UserInstance, password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
  },
});

export default User;
