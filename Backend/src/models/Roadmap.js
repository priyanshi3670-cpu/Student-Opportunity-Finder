const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');

const Roadmap = sequelize.define('Roadmap', {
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
  career_id: {
    type: DataTypes.STRING,
    allowNull: false
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  category: {
    type: DataTypes.STRING
  },
  icon: {
    type: DataTypes.STRING
  },
  description: {
    type: DataTypes.TEXT
  },
  estimated_time: {
    type: DataTypes.STRING
  },
  difficulty: {
    type: DataTypes.STRING
  },
  required_skills: {
    type: DataTypes.TEXT // JSON stringified array
  },
  steps: {
    type: DataTypes.TEXT // JSON stringified array of steps
  },
  completed_steps: {
    type: DataTypes.TEXT // JSON stringified array of completed step IDs
  }
}, {
  tableName: 'roadmaps',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

User.hasMany(Roadmap, { foreignKey: 'user_id' });
Roadmap.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = Roadmap;
