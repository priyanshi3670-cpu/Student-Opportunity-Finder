const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
    validate: {
      isEmail: true
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  role: {
    type: DataTypes.ENUM('student', 'employer', 'admin'),
    defaultValue: 'student'
  },
  profile_picture: {
    type: DataTypes.STRING
  },
  bio: {
    type: DataTypes.TEXT
  },
  skills: {
    type: DataTypes.TEXT
  },
  phone: {
    type: DataTypes.STRING
  },
  education: {
    type: DataTypes.STRING
  },
  college: {
    type: DataTypes.STRING
  },
  location: {
    type: DataTypes.STRING
  },
  interests: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'users',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = User;
