interface Certificate {
  id: string;
  courseTitle: string;
  issueDate: string;
  verificationId: string;
  downloadUrl: string;
  studentName: string;
  instructor: string;
  completionDate: string;
}

interface CourseCompletion {
  courseId: number;
  courseTitle: string;
  studentName: string;
  instructor: string;
  completionDate: string;
}

export const generateCertificate = (completion: CourseCompletion): Certificate => {
  const certificateId = `CERT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  const verificationId = `VERIFY-${Math.random().toString(36).substr(2, 12).toUpperCase()}`;
  
  const certificate: Certificate = {
    id: certificateId,
    courseTitle: completion.courseTitle,
    issueDate: new Date().toISOString(),
    verificationId: verificationId,
    downloadUrl: `/certificates/${certificateId}/download`,
    studentName: completion.studentName,
    instructor: completion.instructor,
    completionDate: completion.completionDate
  };

  // Store certificate in localStorage (in real app, save to database)
  const existingCertificates = JSON.parse(localStorage.getItem('userCertificates') || '[]');
  existingCertificates.push(certificate);
  localStorage.setItem('userCertificates', JSON.stringify(existingCertificates));

  // Add earning for course completion
  const existingEarnings = JSON.parse(localStorage.getItem('userEarnings') || '[]');
  const newEarning = {
    id: `EARN-${Date.now()}`,
    source: `${completion.courseTitle} Completion Bonus`,
    amount: 1000, // PKR 1000 bonus for completing a course
    date: new Date().toISOString(),
    type: 'course-completion'
  };
  existingEarnings.push(newEarning);
  localStorage.setItem('userEarnings', JSON.stringify(existingEarnings));

  return certificate;
};

export const markCourseAsCompleted = (courseId: number, courseTitle: string, instructor: string) => {
  // Get user data
  const userData = JSON.parse(localStorage.getItem('userData') || '{}');
  
  // Update course status in purchased courses
  const purchasedCourses = JSON.parse(localStorage.getItem('purchasedCourses') || '[]');
  const updatedCourses = purchasedCourses.map((course: any) => {
    if (course.courseId === courseId) {
      return {
        ...course,
        status: 'completed',
        progress: 100,
        completionDate: new Date().toISOString()
      };
    }
    return course;
  });
  localStorage.setItem('purchasedCourses', JSON.stringify(updatedCourses));

  // Generate certificate
  const certificate = generateCertificate({
    courseId,
    courseTitle,
    studentName: userData.name || 'Student',
    instructor,
    completionDate: new Date().toISOString()
  });

  return certificate;
};

export const getCertificateById = (certificateId: string): Certificate | null => {
  const certificates = JSON.parse(localStorage.getItem('userCertificates') || '[]');
  return certificates.find((cert: Certificate) => cert.id === certificateId) || null;
};

export const verifyCertificate = (verificationId: string): Certificate | null => {
  const certificates = JSON.parse(localStorage.getItem('userCertificates') || '[]');
  return certificates.find((cert: Certificate) => cert.verificationId === verificationId) || null;
};
