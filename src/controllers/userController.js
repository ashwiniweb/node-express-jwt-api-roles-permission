
const User = require('../models/User');

exports.getUsers = async (req, res) => {
  const users = await User.findAll();

  res.json({
    status: true,
    data: users
  });
};

exports.createUser = async (req, res) => {
  const user = await User.create(req.body);

  res.json({
    status: true,
    data: user
  });
};

exports.updateUser = async (req, res) => {
  await User.update(req.body, {
    where: { id: req.params.id }
  });

  res.json({
    status: true,
    message: 'User updated successfully'
  });
};

exports.deleteUser = async (req, res) => {
  await User.destroy({
    where: { id: req.params.id }
  });

  res.json({
    status: true,
    message: 'User deleted successfully'
  });
};
