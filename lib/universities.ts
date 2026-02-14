// =====================================================
// University Dataset & Student Profile Types
// =====================================================

export interface University {
  university_name: string
  country: string
  min_cgpa: number
  min_ielts: number
  tuition_fee: number
  avg_salary: number
}

export interface StudentProfile {
  studentName: string
  studentEmail: string
  cgpa: number
  ielts: number
  gre: number
  intendedCourse: string
  budget: number
  preferredCountry: string
  careerGoal: string
  preferredIndustry: string
}

export interface RecommendationResult {
  university: University
  category: "Safe" | "Moderate" | "Ambitious"
  admissionChance: number
  roi: number
  roiLevel: "High" | "Medium" | "Low"
}

// =====================================================
// Dummy University Dataset
// =====================================================

export const universities: University[] = [
  { university_name: "Massachusetts Institute of Technology", country: "USA", min_cgpa: 9.0, min_ielts: 7.5, tuition_fee: 55000, avg_salary: 120000 },
  { university_name: "Stanford University", country: "USA", min_cgpa: 8.5, min_ielts: 7.0, tuition_fee: 52000, avg_salary: 115000 },
  { university_name: "Harvard University", country: "USA", min_cgpa: 9.0, min_ielts: 7.5, tuition_fee: 54000, avg_salary: 110000 },
  { university_name: "University of Toronto", country: "Canada", min_cgpa: 7.5, min_ielts: 6.5, tuition_fee: 35000, avg_salary: 80000 },
  { university_name: "University of British Columbia", country: "Canada", min_cgpa: 7.0, min_ielts: 6.5, tuition_fee: 32000, avg_salary: 75000 },
  { university_name: "McGill University", country: "Canada", min_cgpa: 7.5, min_ielts: 6.5, tuition_fee: 28000, avg_salary: 72000 },
  { university_name: "Technical University of Munich", country: "Germany", min_cgpa: 7.0, min_ielts: 6.0, tuition_fee: 5000, avg_salary: 65000 },
  { university_name: "RWTH Aachen University", country: "Germany", min_cgpa: 7.0, min_ielts: 6.0, tuition_fee: 4500, avg_salary: 62000 },
  { university_name: "University of Melbourne", country: "Australia", min_cgpa: 7.5, min_ielts: 6.5, tuition_fee: 38000, avg_salary: 78000 },
  { university_name: "University of Sydney", country: "Australia", min_cgpa: 7.0, min_ielts: 6.5, tuition_fee: 36000, avg_salary: 76000 },
  { university_name: "Monash University", country: "Australia", min_cgpa: 6.5, min_ielts: 6.0, tuition_fee: 33000, avg_salary: 70000 },
  { university_name: "University of Oxford", country: "UK", min_cgpa: 9.0, min_ielts: 7.5, tuition_fee: 40000, avg_salary: 95000 },
  { university_name: "Imperial College London", country: "UK", min_cgpa: 8.0, min_ielts: 7.0, tuition_fee: 38000, avg_salary: 90000 },
  { university_name: "University College London", country: "UK", min_cgpa: 7.5, min_ielts: 6.5, tuition_fee: 35000, avg_salary: 85000 },
  { university_name: "University of Edinburgh", country: "UK", min_cgpa: 7.0, min_ielts: 6.5, tuition_fee: 30000, avg_salary: 78000 },
  { university_name: "ETH Zurich", country: "Germany", min_cgpa: 8.5, min_ielts: 7.0, tuition_fee: 6000, avg_salary: 80000 },
  { university_name: "Georgia Institute of Technology", country: "USA", min_cgpa: 7.5, min_ielts: 6.5, tuition_fee: 42000, avg_salary: 95000 },
  { university_name: "University of Waterloo", country: "Canada", min_cgpa: 7.0, min_ielts: 6.5, tuition_fee: 30000, avg_salary: 78000 },
]

// =====================================================
// Admission Chance Formula
// =====================================================

export function calculateAdmissionChance(
  cgpa: number,
  ielts: number,
  gre: number
): number {
  const cgpaScore = (cgpa / 10) * 50
  const ieltsScore = (ielts / 9) * 30
  const greScore = (gre / 340) * 20
  return Math.min(Math.round(cgpaScore + ieltsScore + greScore), 100)
}

// =====================================================
// ROI Formula
// =====================================================

export function calculateROI(
  avgSalary: number,
  tuitionFee: number
): number {
  return (avgSalary - tuitionFee) / tuitionFee
}

// =====================================================
// Recommendation Engine
// =====================================================

export function getRecommendations(
  profile: StudentProfile
): RecommendationResult[] {
  const results: RecommendationResult[] = []

  for (const uni of universities) {
    const cgpaEligible = profile.cgpa >= uni.min_cgpa - 0.5
    const ieltsEligible = profile.ielts >= uni.min_ielts
    const budgetEligible = profile.budget >= uni.tuition_fee

    if (!cgpaEligible || !ieltsEligible || !budgetEligible) continue

    if (
      profile.preferredCountry &&
      profile.preferredCountry !== "All" &&
      uni.country !== profile.preferredCountry
    )
      continue

    let category: "Safe" | "Moderate" | "Ambitious"

    if (profile.cgpa >= uni.min_cgpa + 1) {
      category = "Safe"
    } else if (profile.cgpa >= uni.min_cgpa) {
      category = "Moderate"
    } else {
      category = "Ambitious"
    }

    const admissionChance = calculateAdmissionChance(
      profile.cgpa,
      profile.ielts,
      profile.gre
    )

    const roi = calculateROI(uni.avg_salary, uni.tuition_fee)

    let roiLevel: "High" | "Medium" | "Low"
    if (roi >= 1.5) roiLevel = "High"
    else if (roi >= 0.8) roiLevel = "Medium"
    else roiLevel = "Low"

    results.push({
      university: uni,
      category,
      admissionChance,
      roi,
      roiLevel,
    })
  }

  return results.sort((a, b) => b.roi - a.roi)
}

// =====================================================
// Default Profile
// =====================================================

export const defaultProfile: StudentProfile = {
  studentName: "",
  studentEmail: "",
  cgpa: 0,
  ielts: 0,
  gre: 0,
  intendedCourse: "",
  budget: 0,
  preferredCountry: "All",
  careerGoal: "",
  preferredIndustry: "",
}
