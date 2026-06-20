const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');
const Opportunity = require('./Opportunity');

const Application = sequelize.define('Application', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  student_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  opportunity_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Opportunity,
      key: 'id'
    }
  },
  status: {
    type: DataTypes.ENUM('applied', 'pending', 'shortlisted', 'accepted', 'rejected'),
    defaultValue: 'applied'
  },
  resume_url: {
    type: DataTypes.STRING
  }
}, {
  tableName: 'applications',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    {
      unique: true,
      fields: ['student_id', 'opportunity_id']
    }
  ]
});

// Associations
User.hasMany(Application, { foreignKey: 'student_id' });
Application.belongsTo(User, { foreignKey: 'student_id', as: 'student' });

Opportunity.hasMany(Application, { foreignKey: 'opportunity_id' });
Application.belongsTo(Opportunity, { foreignKey: 'opportunity_id', as: 'opportunity' });

module.exports = Application;
