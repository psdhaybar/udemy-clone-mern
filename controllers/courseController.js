import Course from "../models/Course.js";

// Create Course
export const createCourse = async (req, res) => {
  try {
    const { title, description, image, price } = req.body;

    const course = await Course.create({
      title,
      description,
      image: image || "https://via.placeholder.com/400",
      price: price || 499,
    });

    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// Add Lesson
export const addLesson = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { title, content } = req.body;

    const course = await Course.findById(courseId);
    course.lessons.push({ title, content });

    await course.save();
    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get All Courses
export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
