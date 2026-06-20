const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');

const Resume = sequelize.define('Resume', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  filename: {
    type: DataTypes.STRING,
    allowNull: false
  },
  score: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  formatting_score: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  skills_score: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  experience_score: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  keywords_score: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  technical_skills: {
    type: DataTypes.TEXT
  },
  soft_skills: {
    type: DataTypes.TEXT
  },
  missing_skills: {
    type: DataTypes.TEXT
  },
  suggestions: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'resumes',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

User.hasMany(Resume, { foreignKey: 'user_id' });
Resume.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = Resume;
