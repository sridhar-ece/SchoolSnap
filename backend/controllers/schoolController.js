const School = require('../models/SchoolModel');

exports.getSchools = async (req, res) => {
  const schools = await School.find();
  res.json(schools);
};

exports.createSchool = async (req, res) => {
  const school = await School.create(req.body);
  res.status(201).json(school);
};
