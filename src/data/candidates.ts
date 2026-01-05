export type Candidate = {
  id: number;
  name: string;
  skills: string;
  score: number;
  status: string;
};

const candidates: Candidate[] = [
  {
    id: 1,
    name: "Amit Sharma",
    skills: "React, Node.js",
    score: 86,
    status: "Shortlisted",
  },
  {
    id: 2,
    name: "Neha Verma",
    skills: "Python, ML",
    score: 78,
    status: "Under Review",
  },
  {
    id: 3,
    name: "Rahul Mehta",
    skills: "Java, Spring Boot",
    score: 72,
    status: "Applied",
  },
];

export default candidates;
