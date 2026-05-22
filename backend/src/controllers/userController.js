const profile = async (req, res) => {

  res.status(200).json({
    success: true,
    message: "Protected Profile Route",
    user: req.user,
  });

};

const adminDashboard = async (req, res) => {

  res.status(200).json({
    success: true,
    message: "Welcome Admin",
  });

};

module.exports = {
  profile,
  adminDashboard,
};
