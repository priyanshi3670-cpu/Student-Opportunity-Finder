const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');

const Opportunity = sequelize.define('Opportunity', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  type: {
    type: DataTypes.ENUM('internship', 'scholarship', 'hackathon', 'competition', 'research', 'fellowship'),
    allowNull: false
  },
  location: {
    type: DataTypes.STRING,
    defaultValue: 'Remote'
  },
  deadline: {
    type: DataTypes.DATEONLY
  },
  requirements: {
    type: DataTypes.TEXT
  },
  stipend: {
    type: DataTypes.STRING
  },
  employer_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  category: {
    type: DataTypes.STRING
  },
  skills: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'opportunities',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

// Associations
User.hasMany(Opportunity, { foreignKey: 'employer_id' });
Opportunity.belongsTo(User, { foreignKey: 'employer_id', as: 'employer' });

module.exports = Opportunity;
