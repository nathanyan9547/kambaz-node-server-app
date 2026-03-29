import { v4 as uuidv4 } from "uuid";

export default function EnrollmentsDao(db) {
  function enrollUserInCourse(userId, courseId) {
    const { enrollments } = db;
    const already = enrollments.find((enrollment) => enrollment.user === userId && enrollment.course === courseId);
    if (!already) {
      db.enrollments.push({ _id: uuidv4(), user: userId, course: courseId });
    }
  }

  function unenrollUserFromCourse(userId, courseId) {
    const { enrollments } = db;
    db.enrollments = enrollments.filter((enrollment) => !(enrollment.user === userId && enrollment.course === courseId));
  }

  function findEnrollmentsForUser(userId) {
    const { enrollments } = db;
    return enrollments.filter((enrollment) => enrollment.user === userId);
  }

  return { enrollUserInCourse, unenrollUserFromCourse, findEnrollmentsForUser };
}
