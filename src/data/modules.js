import { lessons } from './mis/lessons.js'

// A module without lessons has no content yet, so it is shown as coming soon.
export const semesters = [
  {
    name: 'L3S1',
    modules: [
      { code: 'MIS', title: 'Management Information Systems', path: '/mis', lessons },
      { code: 'NP', title: 'Network Programming', path: '/network-programming' },
    ],
  },
  {
    name: 'L4S1',
    modules: [
      {
        code: 'ASE',
        title: 'Advanced Software Engineering',
        path: '/advanced-software-engineering',
      },
      { code: 'BD', title: 'Big Data', path: '/big-data' },
    ],
  },
]

export const emptyModules = semesters
  .flatMap(({ modules }) => modules)
  .filter((module) => !module.lessons)
