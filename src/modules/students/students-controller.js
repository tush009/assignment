const asyncHandler = require("express-async-handler");

const { getAllStudents, addNewStudent, getStudentDetail, setStudentStatus, updateStudent } = require("./students-service");
const { ApiError } = require("../../utils");

const handleGetAllStudents = asyncHandler(async (req, res) => {
  try {
    // fetching all students
    const students = await getAllStudents(req);
    res.json({ students });
  } catch (error) {
    // throwing an error
    throw new ApiError(500, error.message);
  }
});

const handleAddStudent = asyncHandler(async (req, res) => {
  try {
    // Create new student
    const result = await addNewStudent(req.body);

    // Success response
    res.json(result);
  } catch (error) {
    // throwing an error
    throw new ApiError(500, error.message);
  }
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
  try {
    // Access ID from route parameter
    const userId = req.params.id;
    // updating student
    const result = await updateStudent({ ...req.body, userId });

    // Success response
    res.json(result);
  } catch (error) {
    // throwing an error
    throw new ApiError(500, error.message);
  }
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
  try {
    // Access ID from route parameter
    const userId = req.params.id;

    // get student details
    const result = await getStudentDetail(userId);

    // Success response
    res.json(result);
  } catch (error) {
    // throwing an error
    throw new ApiError(500, error.message);
  }
});

const handleStudentStatus = asyncHandler(async (req, res) => {
  try {
    // Access ID from route parameter
    const userId = req.params.id;

    // updating student status
    const result = await setStudentStatus({ ...req.body, userId });

    // Success response
    res.json(result);
  } catch (error) {
    // throwing an error
    throw new ApiError(500, error.message);
  }
});

module.exports = {
  handleGetAllStudents,
  handleGetStudentDetail,
  handleAddStudent,
  handleStudentStatus,
  handleUpdateStudent,
};
