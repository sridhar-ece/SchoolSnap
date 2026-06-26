const Package = require('../models/PackageModel');

exports.getPackages = async (req, res) => {
  const packages = await Package.find();
  res.json(packages);
};

exports.createPackage = async (req, res) => {
  const newPackage = await Package.create(req.body);
  res.status(201).json(newPackage);
};
