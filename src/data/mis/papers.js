import nov2022 from './past-papers/2022-nov.json'
import nov2023 from './past-papers/2023-nov.json'
import jan2025 from './past-papers/2025-jan.json'

// Newest first. A paper without questions is listed but cannot be opened.
// mcqMarks: the marks for the whole MCQ section, as printed on the paper.
export const papers = [
  {
    id: '2026-jan',
    year: 2026,
    month: 'January',
    questions: [],
    note: 'The MCQ pages are missing from this paper.',
  },
  { id: '2025-jan', year: 2025, month: 'January', questions: jan2025, mcqMarks: 45 },
  { id: '2023-nov', year: 2023, month: 'November', questions: nov2023, mcqMarks: 30 },
  { id: '2022-nov', year: 2022, month: 'November', questions: nov2022, mcqMarks: 40 },
]
