export type QuestionCategory = 'MCQ' | 'Assertion-Reason' | 'Very Short Answer' | 'Short Answer' | 'Competency Based' | 'Long Answer';

export interface Question {
  id: string;
  number: number;
  text: string;
  marks: number;
  category: QuestionCategory;
  images?: string[]; // For diagrams if needed (using placeholders)
  options?: string[]; // For MCQs
  answer?: string; // Correct answer or key points
}

export interface Paper {
  id: string;
  classLevel: '10' | '12';
  subject: string;
  year: number;
  set: string; // e.g., "Set 1", "Set 2", "Delhi", "All India"
  questions: Question[];
}

// Mock Data - Representative Real Questions
export const PAPERS: Paper[] = [
  {
    id: "c10-math-2024-set1",
    classLevel: "10",
    subject: "Mathematics",
    year: 2024,
    set: "Set 1 (Standard)",
    questions: [
      {
        id: "q1",
        number: 1,
        text: "If the sum of zeroes of the quadratic polynomial kx² + 2x + 3k is equal to their product, then find the value of k.",
        marks: 1,
        category: "MCQ",
        options: ["-2/3", "2/3", "3/2", "-3/2"],
        answer: "-2/3"
      },
      {
        id: "q2",
        number: 2,
        text: "Find the discriminant of the quadratic equation 2x² - 4x + 3 = 0, and hence find the nature of its roots.",
        marks: 2,
        category: "Short Answer",
        answer: "Discriminant (D) = -8. Since D < 0, the equation has no real roots."
      },
      {
        id: "q3",
        number: 3,
        text: "Prove that √3 is an irrational number.",
        marks: 3,
        category: "Short Answer",
        answer: "Proof by contradiction assuming √3 = a/b where a and b are coprime."
      },
      {
        id: "q4",
        number: 4,
        text: "A tower stands vertically on the ground. From a point on the ground, which is 15 m away from the foot of the tower, the angle of elevation of the top of the tower is found to be 60°. Find the height of the tower.",
        marks: 3,
        category: "Competency Based",
        answer: "15√3 m"
      },
      {
        id: "q5",
        number: 5,
        text: "A medicine capsule is in the shape of a cylinder with two hemispheres stuck to each of its ends. The length of the entire capsule is 14 mm and the diameter of the capsule is 5 mm. Find its surface area.",
        marks: 5,
        category: "Long Answer",
        answer: "220 mm²"
      }
    ]
  },
  {
    id: "c10-science-2023-set1",
    classLevel: "10",
    subject: "Science",
    year: 2023,
    set: "Set 1",
    questions: [
      {
        id: "sq1",
        number: 1,
        text: "Name the part of the brain which controls equilibrium and posture of the body.",
        marks: 1,
        category: "MCQ",
        options: ["Cerebrum", "Cerebellum", "Medulla", "Pons"],
        answer: "Cerebellum"
      },
      {
        id: "sq2",
        number: 2,
        text: "Why do stars twinkle but planets do not?",
        marks: 2,
        category: "Assertion-Reason",
        answer: "Stars twinkle due to atmospheric refraction of point-sized light sources. Planets are extended sources, so effects nullify."
      },
      {
        id: "sq3",
        number: 3,
        text: "Write the balanced chemical equation for the reaction that occurs when lead nitrate is heated. Identify the type of reaction.",
        marks: 3,
        category: "Short Answer",
        answer: "2Pb(NO3)2(s) → 2PbO(s) + 4NO2(g) + O2(g). Thermal Decomposition Reaction."
      },
      {
        id: "sq4",
        number: 4,
        text: "Explain the formation of a rainbow in the sky with the help of a labeled diagram.",
        marks: 3,
        category: "Competency Based",
        answer: "Caused by dispersion, refraction, and internal reflection of sunlight by water droplets."
      }
    ]
  },
  {
    id: "c12-physics-2024-set1",
    classLevel: "12",
    subject: "Physics",
    year: 2024,
    set: "Set 1",
    questions: [
      {
        id: "pq1",
        number: 1,
        text: "An electric dipole is placed in a uniform electric field. Show that it is in stable equilibrium when the dipole moment is parallel to the field.",
        marks: 2,
        category: "Short Answer",
        answer: "Stable equilibrium occurs at θ = 0°, where Torque = 0 and Potential Energy is minimum (-pE)."
      },
      {
        id: "pq2",
        number: 2,
        text: "Draw the energy band diagram of an n-type semiconductor at T > 0K.",
        marks: 2,
        category: "Short Answer",
        answer: "Donor energy level lies just below the conduction band."
      },
      {
        id: "pq3",
        number: 3,
        text: "Using Bio-Savart law, derive the expression for the magnetic field at a point on the axis of a circular current carrying loop.",
        marks: 3,
        category: "Competency Based",
        answer: "B = (μ₀IR²)/(2(R²+x²)^(3/2))"
      },
      {
        id: "pq4",
        number: 4,
        text: "Define the term 'wavefront'. Using Huygens' principle, verify the laws of reflection at a plane surface.",
        marks: 5,
        category: "Long Answer",
        answer: "Wavefront is the locus of all particles vibrating in the same phase."
      }
    ]
  },
  {
    id: "c12-chem-2023-set1",
    classLevel: "12",
    subject: "Chemistry",
    year: 2023,
    set: "Set 1",
    questions: [
      {
        id: "cq1",
        number: 1,
        text: "Define the term 'molarity'. How does it change with temperature?",
        marks: 1,
        category: "MCQ",
        options: ["Moles/Litre", "Moles/Kg", "Mass/Volume", "None of these"],
        answer: "Moles of solute per litre of solution. It decreases with increase in temperature."
      },
      {
        id: "cq2",
        number: 2,
        text: "Write the IUPAC name of the following complex: [Co(NH3)5Cl]Cl2",
        marks: 1,
        category: "Assertion-Reason",
        answer: "Pentaamminechloridocobalt(III) chloride"
      },
      {
        id: "cq3",
        number: 3,
        text: "Account for the following: (i) Aniline does not undergo Friedel-Crafts reaction. (ii) pKb of aniline is more than that of methylamine.",
        marks: 3,
        category: "Short Answer",
        answer: "(i) Aniline forms a salt with Lewis acid AlCl3. (ii) In aniline, the lone pair is delocalized due to resonance."
      }
    ]
  },
  {
    id: "c12-math-2025-set1",
    classLevel: "12",
    subject: "Mathematics",
    year: 2025,
    set: "Set 1",
    questions: [
      {
        id: "m2025-1",
        number: 1,
        text: "If A = [[-1, 0, 0], [0, 1, 0], [0, 0, 1]], then A⁻¹ is:",
        marks: 1,
        category: "MCQ",
        options: [
          "[[ -1, 0, 0], [0, -1, 0], [0, 0, -1]]",
          "[[ 1, 0, 0], [0, -1, 0], [0, 0, -1]]",
          "[[ -1, 0, 0], [0, -1, 0], [0, 0, 1]]",
          "[[ -1, 0, 0], [0, 1, 0], [0, 0, 1]]"
        ],
        answer: "[[ -1, 0, 0], [0, 1, 0], [0, 0, 1]]"
      },
      {
        id: "m2025-2",
        number: 2,
        text: "If vector a = 3i + 2j - k and vector b = i - j + k, then which of the following is correct?",
        marks: 1,
        category: "MCQ",
        options: ["a || b", "a ⊥ b", "|b| > |a|", "|a| = |b|"],
        answer: "a ⊥ b"
      },
      {
        id: "m2025-3",
        number: 3,
        text: "∫₋₁¹ (|x|/x) dx, x ≠ 0 is equal to",
        marks: 1,
        category: "MCQ",
        options: ["-1", "0", "1", "2"],
        answer: "0"
      },
      {
        id: "m2025-4",
        number: 4,
        text: "Which of the following is not a homogeneous function of x and y?",
        marks: 1,
        category: "MCQ",
        options: ["y² - xy", "x - 3y", "sin²(y/x) + y/x", "tan x - sec y"],
        answer: "tan x - sec y"
      },
      {
        id: "m2025-5",
        number: 5,
        text: "If f(x) = |x| + |x - 1|, then which of the following is correct?",
        marks: 1,
        category: "MCQ",
        options: [
          "f(x) is both continuous and differentiable at x=0 and x=1",
          "f(x) is differentiable but not continuous at x=0 and x=1",
          "f(x) is continuous but not differentiable at x=0 and x=1",
          "f(x) is neither continuous nor differentiable at x=0 and x=1"
        ],
        answer: "f(x) is continuous but not differentiable at x=0 and x=1"
      },
      {
        id: "m2025-6",
        number: 6,
        text: "If A is a square matrix of order 2 such that det(A) = 4, then det(4 adj A) is equal to:",
        marks: 1,
        category: "MCQ",
        options: ["16", "64", "256", "512"],
        answer: "64"
      },
      {
        id: "m2025-7",
        number: 7,
        text: "If E and F are two independent events such that P(E) = 2/3, P(F) = 3/7, then P(E/F) is equal to:",
        marks: 1,
        category: "MCQ",
        options: ["1/6", "1/2", "2/3", "7/9"],
        answer: "2/3"
      },
      {
        id: "m2025-8",
        number: 8,
        text: "The absolute maximum value of function f(x) = x³ - 3x + 2 in [0, 2] is:",
        marks: 1,
        category: "MCQ",
        options: ["0", "2", "4", "5"],
        answer: "4"
      },
      {
        id: "m2025-9",
        number: 9,
        text: "Let A = [[1, -2, -1], [0, 4, -1], [-3, 2, 1]], B = [[-2], [-5], [-7]], C = [9, 8, 7], which of the following is defined?",
        marks: 1,
        category: "MCQ",
        options: ["Only AB", "Only AC", "Only BA", "All AB, AC and BA"],
        answer: "Only AB"
      },
      {
        id: "m2025-10",
        number: 10,
        text: "If ∫ 1/(x(2^x + 1)) dx = k * 2^x + C, then k is equal to",
        marks: 1,
        category: "MCQ",
        options: ["-1/log 2", "-log 2", "-1", "1/2"],
        answer: "-log 2"
      },
      {
        id: "m2025-11",
        number: 11,
        text: "If vector a + b + c = 0, |a| = √37, |b| = 3 and |c| = 4, then angle between b and c is",
        marks: 1,
        category: "MCQ",
        options: ["π/6", "π/4", "π/3", "π/2"],
        answer: "π/3"
      },
      {
        id: "m2025-12",
        number: 12,
        text: "The integrating factor of differential equation (x + 2y³) dy/dx = 2y is",
        marks: 1,
        category: "MCQ",
        options: ["e^(y²/2)", "1/√y", "1/y²", "e^(-1/y²)"],
        answer: "1/√y"
      },
      {
        id: "m2025-13",
        number: 13,
        text: "If A = [[7, 0, x], [0, 7, 0], [0, 0, y]] is a scalar matrix, then yˣ is equal to",
        marks: 1,
        category: "MCQ",
        options: ["0", "1", "7", "±7"],
        answer: "1"
      },
      {
        id: "m2025-14",
        number: 14,
        text: "The corner points of the feasible region in graphical representation of a L.P.P. are (2, 72), (15, 20) and (40, 15). If Z = 18x + 9y be the objective function, then",
        marks: 1,
        category: "MCQ",
        options: [
          "Z is maximum at (2, 72), minimum at (15, 20)",
          "Z is maximum at (15, 20), minimum at (40, 15)",
          "Z is maximum at (40, 15), minimum at (15, 20)",
          "Z is maximum at (40, 15), minimum at (2, 72)"
        ],
        answer: "Z is maximum at (2, 72), minimum at (15, 20)"
      },
      {
        id: "m2025-15",
        number: 15,
        text: "If A and B are invertible matrices, then which of the following is not correct?",
        marks: 1,
        category: "MCQ",
        options: [
          "(A + B)⁻¹ = B⁻¹ + A⁻¹",
          "(AB)⁻¹ = B⁻¹A⁻¹",
          "adj(A) = |A| A⁻¹",
          "|A⁻¹| = |A|⁻¹"
        ],
        answer: "(A + B)⁻¹ = B⁻¹ + A⁻¹"
      },
      {
        id: "m2025-16",
        number: 16,
        text: "If the feasible region of a linear programming problem with objective function Z = ax + by, is bounded, then which of the following is correct?",
        marks: 1,
        category: "MCQ",
        options: [
          "It will only have a maximum value.",
          "It will only have a minimum value.",
          "It will have both maximum and minimum values.",
          "It will have neither maximum nor minimum value."
        ],
        answer: "It will have both maximum and minimum values."
      },
      {
        id: "m2025-17",
        number: 17,
        text: "The area of the shaded region bounded by the curves y² = x, x = 4 and the x-axis is given by",
        marks: 1,
        category: "MCQ",
        options: [
          "∫₀⁴ x dx",
          "∫₀² y² dy",
          "2 ∫₀⁴ √x dx",
          "∫₀⁴ √x dx"
        ],
        answer: "∫₀⁴ √x dx"
      },
      {
        id: "m2025-19",
        number: 19,
        text: "Assertion (A): Let Z be the set of integers. A function f: Z → Z defined as f(x) = 3x - 5, ∀x ∈ Z is a bijective.\nReason (R): A function is a bijective if it is both surjective and injective.",
        marks: 1,
        category: "Assertion-Reason",
        options: ["A", "B", "C", "D"],
        answer: "Assertion (A) is false, but Reason (R) is true."
      },
      {
        id: "m2025-20",
        number: 20,
        text: "Assertion (A): f(x) = {3x - 8, x ≤ 5; 2k, x > 5} is continuous at x = 5 for k = 7/2.\nReason (R): For a function f to be continuous at x = a, lim(x→a⁻) f(x) = lim(x→a⁺) f(x) = f(a).",
        marks: 1,
        category: "Assertion-Reason",
        answer: "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of the Assertion (A)."
      },
      {
        id: "m2025-21",
        number: 21,
        text: "Differentiate 2cos²x w.r.t cos²x.",
        marks: 2,
        category: "Short Answer",
        answer: "2"
      },
      {
        id: "m2025-22",
        number: 22,
        text: "Evaluate: tan⁻¹[2 sin(2 cos⁻¹(√3/2))]",
        marks: 2,
        category: "Short Answer",
        answer: "π/3"
      },
      {
        id: "m2025-23",
        number: 23,
        text: "The diagonals of a parallelogram are given by vector a = 2i - j + k and vector b = i + 3j - k. Find the area of the parallelogram.",
        marks: 2,
        category: "Short Answer",
        answer: "1/2 |a x b|"
      },
      {
        id: "m2025-24",
        number: 24,
        text: "Find the intervals in which function f(x) = 5x^(3/2) - 3x^(5/2) is (i) increasing (ii) decreasing.",
        marks: 2,
        category: "Short Answer",
        answer: "Find f'(x) and solve inequalities."
      },
      {
        id: "m2025-25",
        number: 25,
        text: "Two friends while flying kites from different locations, find the strings of their kites crossing each other. The strings can be represented by vectors a = 3i + j + 2k and b = 2i - 2j + 4k. Determine the angle formed between the kite strings. Assume there is no slack in the strings.",
        marks: 2,
        category: "Short Answer",
        answer: "cos θ = (a.b) / (|a||b|)"
      },
      {
        id: "m2025-26",
        number: 26,
        text: "The side of an equilateral triangle is increasing at the rate of 3 cm/s. At what rate is its area increasing when the side of the triangle is 15 cm?",
        marks: 3,
        category: "Short Answer",
        answer: "45√3/2 cm²/s"
      },
      {
        id: "m2025-27",
        number: 27,
        text: "Solve the following linear programming problem graphically: Maximise Z = x + 2y subject to constraints: x - y ≥ 0, x - 2y ≥ -2, x ≥ 0, y ≥ 0.",
        marks: 3,
        category: "Short Answer",
        answer: "Graph the constraints and find corner points."
      },
      {
        id: "m2025-28",
        number: 28,
        text: "Find: ∫ (x + sin x) / (1 + cos x) dx",
        marks: 3,
        category: "Short Answer",
        answer: "x tan(x/2) + C"
      },
      {
        id: "m2025-29",
        number: 29,
        text: "Verify that lines given by r = (1 - λ)i + (λ - 2)j + (3 - 2λ)k and r = (μ + 1)i + (2μ - 1)j - (2μ + 1)k are skew lines. Hence, find shortest distance between the lines.",
        marks: 3,
        category: "Short Answer",
        answer: "Use formula for shortest distance between skew lines."
      },
      {
        id: "m2025-30",
        number: 30,
        text: "The probability distribution for the number of students being absent in a class on a Saturday is as follows: X: 0, 1, 2, 3, 4, 5; P(X): p, 2p, 3p, p. (i) Calculate p. (ii) Calculate the mean of the number of absent students on Saturday.",
        marks: 3,
        category: "Short Answer",
        answer: "(i) p = 1/7 (ii) Mean = Σ x P(x)"
      },
      {
        id: "m2025-31",
        number: 31,
        text: "Sketch the graph of y = |x + 3| and find the area of the region enclosed by the curve, x-axis, between x = -6 and x = 0, using integration.",
        marks: 3,
        category: "Short Answer",
        answer: "9 sq units"
      },
      {
        id: "m2025-32",
        number: 32,
        text: "If √(1 - x²) + √(1 - y²) = a(x - y), then prove that dy/dx = √(1 - y²) / √(1 - x²).",
        marks: 5,
        category: "Long Answer",
        answer: "Differentiation proof."
      },
      {
        id: "m2025-33",
        number: 33,
        text: "Find the absolute maximum and absolute minimum of function f(x) = 2x³ - 15x² + 36x + 1 on [1, 5].",
        marks: 5,
        category: "Long Answer",
        answer: "Find critical points and evaluate at endpoints."
      },
      {
        id: "m2025-34",
        number: 34,
        text: "Find the image A' of the point A(1, 6, 3) in the line x/1 = (y-1)/2 = (z-2)/3. Also, find the equation of the line joining A and A'.",
        marks: 5,
        category: "Long Answer",
        answer: "Use perpendicular distance method."
      },
      {
        id: "m2025-35",
        number: 35,
        text: "A school wants to allocate students into three clubs: Sports, Music and Drama. Conditions: Sports = Music + Drama; Music = 20 more than half of Sports; Total = 180. Find number of students in each club using matrix method.",
        marks: 5,
        category: "Long Answer",
        answer: "Form linear equations and solve using matrices."
      },
      {
        id: "m2025-36",
        number: 36,
        text: "Case Study: A technical company is designing a rectangular solar panel installation on a roof using 300 metres of boundary material. The design includes a partition running parallel to one of the sides dividing the area into two sections. Let length of side perpendicular to partition be x and parallel be y. (i) Write equation for total boundary material. (ii) Write area function. (iii) Find critical points for maximum area.",
        marks: 4,
        category: "Competency Based",
        answer: "Optimization problem."
      },
      {
        id: "m2025-37",
        number: 37,
        text: "Case Study: A class-room teacher writes relations on set A = {1, 2, 3}. R1 = {(2,3), (3,2)}, R2 = {(1,2), (1,3), (3,2)}, etc. (i) Identify relation which is reflexive, transitive but not symmetric. (ii) Identify relation which is reflexive and symmetric but not transitive. (iii) Identify relations which are symmetric but neither reflexive nor transitive.",
        marks: 4,
        category: "Competency Based",
        answer: "Relation properties analysis."
      },
      {
        id: "m2025-38",
        number: 38,
        text: "Case Study: A bank offers loan at fixed, floating and variable rates with probabilities 10%, 20%, 70%. Default probabilities are 5%, 3%, 1%. (i) Probability that a customer defaults? (ii) Probability that customer availed variable rate given they defaulted?",
        marks: 4,
        category: "Competency Based",
        answer: "Bayes' Theorem application."
      }
    ]
  },
  {
    id: "c12-math-2025-set2",
    classLevel: "12",
    subject: "Mathematics",
    year: 2025,
    set: "Set 2",
    questions: [
      {
        id: "m2025-s2-1",
        number: 1,
        text: "If E and F are two independent events such that P(E) = 2/3, P(F) = 3/7, then P(E/F) is equal to:",
        marks: 1,
        category: "MCQ",
        options: ["1/6", "1/2", "2/3", "7/9"],
        answer: "2/3"
      },
      {
        id: "m2025-s2-2",
        number: 2,
        text: "If vector α = i - 4j + 9k and vector β = 2i - 8j + λk are two mutually parallel vectors, then λ is equal to:",
        marks: 1,
        category: "MCQ",
        options: ["-18", "18", "-34/9", "34/9"],
        answer: "18"
      },
      {
        id: "m2025-s2-3",
        number: 3,
        text: "∫ (1 - 2sin x) / cos²x dx is equal to:",
        marks: 1,
        category: "MCQ",
        options: [
          "tan x - 2 sec x + C",
          "-tan x + 2 sec x + C",
          "-tan x - 2 sec x + C",
          "tan x + 2 sec x + C"
        ],
        answer: "tan x - 2 sec x + C"
      },
      {
        id: "m2025-s2-4",
        number: 4,
        text: "If vector a + b + c = 0, |a| = √37, |b| = 3 and |c| = 4, then angle between b and c is",
        marks: 1,
        category: "MCQ",
        options: ["π/6", "π/4", "π/3", "π/2"],
        answer: "π/3"
      },
      {
        id: "m2025-s2-5",
        number: 5,
        text: "The graph of a trigonometric function is as shown (sine wave from -π/2 to π/2). Which of the following will represent graph of its inverse?",
        marks: 1,
        category: "MCQ",
        options: ["Graph A", "Graph B", "Graph C", "Graph D"],
        answer: "Graph B"
      },
      {
        id: "m2025-s2-6",
        number: 6,
        text: "If A is a square matrix of order 3 such that det(A) = 9, then det(9 A⁻¹) is equal to",
        marks: 1,
        category: "MCQ",
        options: ["9", "9²", "9³", "9⁴"],
        answer: "9²"
      },
      {
        id: "m2025-s2-7",
        number: 7,
        text: "If f(x) = |x| + |x - 1|, then which of the following is correct?",
        marks: 1,
        category: "MCQ",
        options: [
          "f(x) is both continuous and differentiable at x=0 and x=1",
          "f(x) is differentiable but not continuous at x=0 and x=1",
          "f(x) is continuous but not differentiable at x=0 and x=1",
          "f(x) is neither continuous nor differentiable at x=0 and x=1"
        ],
        answer: "f(x) is continuous but not differentiable at x=0 and x=1"
      },
      {
        id: "m2025-s2-8",
        number: 8,
        text: "Which of the following is not a homogeneous function of x and y?",
        marks: 1,
        category: "MCQ",
        options: ["y² - xy", "x - 3y", "sin²(y/x) + y/x", "tan x - sec y"],
        answer: "tan x - sec y"
      },
      {
        id: "m2025-s2-9",
        number: 9,
        text: "Let A be a matrix of order m × n and B is a matrix such that AᵀB and BAᵀ are defined. Then, the order of B is:",
        marks: 1,
        category: "MCQ",
        options: ["m × m", "n × n", "m × n", "n × m"],
        answer: "m × n"
      },
      {
        id: "m2025-s2-10",
        number: 10,
        text: "If the feasible region of a linear programming problem with objective function Z = ax + by, is bounded, then which of the following is correct?",
        marks: 1,
        category: "MCQ",
        options: [
          "It will only have a maximum value.",
          "It will only have a minimum value.",
          "It will have both maximum and minimum values.",
          "It will have neither maximum nor minimum value."
        ],
        answer: "It will have both maximum and minimum values."
      },
      {
        id: "m2025-s2-11",
        number: 11,
        text: "If A = [[-1, 0, 0], [0, 1, 0], [0, 0, 1]], then A⁻¹ is",
        marks: 1,
        category: "MCQ",
        options: [
          "[[ -1, 0, 0], [0, 1, 0], [0, 0, 1]]",
          "[[ 0, -1, 0], [1, 0, 0], [0, 0, 1]]",
          "[[ -1, 0, 0], [0, -1, 0], [0, 0, 1]]",
          "[[ 0, 0, -1], [0, 1, 0], [1, 0, 0]]"
        ],
        answer: "[[ -1, 0, 0], [0, 1, 0], [0, 0, 1]]"
      },
      {
        id: "m2025-s2-12",
        number: 12,
        text: "The integrating factor of the differential equation dy/dx + y = (1+y)/x is",
        marks: 1,
        category: "MCQ",
        options: ["xe^x", "e^x/x", "x/e^x", "xe^(1/x)"],
        answer: "e^x/x"
      },
      {
        id: "m2025-s2-13",
        number: 13,
        text: "Let A = [a_ij] be a square matrix of order 3 such that a_ij = j - 2i. Then which of the following is true?",
        marks: 1,
        category: "MCQ",
        options: ["a_12 > 0", "all a_ij < 0", "a_13 + a_31 = -6", "a_23 > a_32"],
        answer: "a_23 > a_32"
      },
      {
        id: "m2025-s2-14",
        number: 14,
        text: "The absolute maximum value of function f(x) = x³ - 3x + 2 in [0, 2] is:",
        marks: 1,
        category: "MCQ",
        options: ["0", "2", "4", "5"],
        answer: "4"
      },
      {
        id: "m2025-s2-15",
        number: 15,
        text: "If ∫ (2^(1/x) / x²) dx = k * 2^(1/x) + C, then k is equal to",
        marks: 1,
        category: "MCQ",
        options: ["-1/log 2", "-log 2", "-1", "1/2"],
        answer: "-1/log 2"
      },
      {
        id: "m2025-s2-16",
        number: 16,
        text: "If A and B are invertible matrices, then which of the following is not correct?",
        marks: 1,
        category: "MCQ",
        options: [
          "(A + B)⁻¹ = B⁻¹ + A⁻¹",
          "(AB)⁻¹ = B⁻¹A⁻¹",
          "adj(A) = |A| A⁻¹",
          "|A⁻¹| = |A|⁻¹"
        ],
        answer: "(A + B)⁻¹ = B⁻¹ + A⁻¹"
      },
      {
        id: "m2025-s2-17",
        number: 17,
        text: "The corner points of the feasible region in graphical representation of a L.P.P. are (2, 72), (15, 20) and (40, 15). If Z = 18x + 9y be the objective function, then",
        marks: 1,
        category: "MCQ",
        options: [
          "Z is maximum at (2, 72), minimum at (15, 20)",
          "Z is maximum at (15, 20), minimum at (40, 15)",
          "Z is maximum at (40, 15), minimum at (15, 20)",
          "Z is maximum at (40, 15), minimum at (2, 72)"
        ],
        answer: "Z is maximum at (40, 15), minimum at (15, 20)"
      },
      {
        id: "m2025-s2-18",
        number: 18,
        text: "The area of the shaded region bounded by the curves y² = x, x = 4 and the x-axis is given by",
        marks: 1,
        category: "MCQ",
        options: [
          "∫₀⁴ x dx",
          "∫₀² y² dy",
          "2 ∫₀⁴ √x dx",
          "∫₀⁴ √x dx"
        ],
        answer: "2 ∫₀⁴ √x dx"
      },
      {
        id: "m2025-s2-19",
        number: 19,
        text: "Assertion (A): Let Z be the set of integers. A function f: Z → Z defined as f(x) = 3x - 5, ∀x ∈ Z is a bijective.\nReason (R): A function is a bijective if it is both surjective and injective.",
        marks: 1,
        category: "Assertion-Reason",
        options: ["A", "B", "C", "D"],
        answer: "Assertion (A) is false, but Reason (R) is true."
      },
      {
        id: "m2025-s2-20",
        number: 20,
        text: "Assertion (A): f(x) = {3x - 8, x ≤ 5; 2k, x > 5} is continuous at x = 5 for k = 7/2.\nReason (R): For a function f to be continuous at x = a, lim(x→a⁻) f(x) = lim(x→a⁺) f(x) = f(a).",
        marks: 1,
        category: "Assertion-Reason",
        answer: "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of the Assertion (A)."
      },
      {
        id: "m2025-s2-21",
        number: 21,
        text: "Two friends while flying kites from different locations, find the strings of their kites crossing each other. The strings can be represented by vectors a = 3i + j + 2k and b = 2i - 2j + 4k. Determine the angle formed between the kite strings. Assume there is no slack in the strings.",
        marks: 2,
        category: "Short Answer",
        answer: "cos θ = (a.b) / (|a||b|)"
      },
      {
        id: "m2025-s2-22",
        number: 22,
        text: "Find the values of 'a' for which f(x) = x² - 2ax + b is an increasing function for x > 0.",
        marks: 2,
        category: "Short Answer",
        answer: "a ≤ 0"
      },
      {
        id: "m2025-s2-23",
        number: 23,
        text: "Differentiate 2cos²x w.r.t cos²x.",
        marks: 2,
        category: "Short Answer",
        answer: "2"
      },
      {
        id: "m2025-s2-24",
        number: 24,
        text: "Evaluate: sin⁻¹(sin(3π/5))",
        marks: 2,
        category: "Short Answer",
        answer: "2π/5"
      },
      {
        id: "m2025-s2-25",
        number: 25,
        text: "The diagonals of a parallelogram are given by vector a = 2i - j + k and vector b = i + 3j - k. Find the area of the parallelogram.",
        marks: 2,
        category: "Short Answer",
        answer: "1/2 |a x b|"
      },
      {
        id: "m2025-s2-26",
        number: 26,
        text: "Verify that lines given by r = (1 - λ)i + (λ - 2)j + (3 - 2λ)k and r = (μ + 1)i + (2μ - 1)j - (2μ + 1)k are skew lines. Hence, find shortest distance between the lines.",
        marks: 3,
        category: "Short Answer",
        answer: "Use formula for shortest distance between skew lines."
      },
      {
        id: "m2025-s2-27",
        number: 27,
        text: "Solve the following linear programming problem graphically: Maximise Z = 20x + 30y Subject to constraints: x + y ≤ 80, 2x + 3y ≥ 100, x ≥ 14, y ≥ 14.",
        marks: 3,
        category: "Short Answer",
        answer: "Graph constraints and find max Z."
      },
      {
        id: "m2025-s2-28",
        number: 28,
        text: "The area of an expanding rectangle is increasing at the rate of 48 cm²/s. The length of the rectangle is always square of its breadth. At what rate the length of rectangle increasing at an instant, when breadth = 4.5 cm?",
        marks: 3,
        category: "Short Answer",
        answer: "Use chain rule."
      },
      {
        id: "m2025-s2-29",
        number: 29,
        text: "The probability distribution for the number of students being absent in a class on a Saturday is as follows: X: 0, 1, 2, 3, 4, 5; P(X): p, 2p, 3p, p. (i) Calculate p. (ii) Calculate the mean of the number of absent students on Saturday.",
        marks: 3,
        category: "Short Answer",
        answer: "(i) p = 1/7 (ii) Mean = Σ x P(x)"
      },
      {
        id: "m2025-s2-30",
        number: 30,
        text: "Find: ∫ cos 2x / (sin x + cos x)² dx",
        marks: 3,
        category: "Short Answer",
        answer: "ln|sin x + cos x| + C"
      },
      {
        id: "m2025-s2-31",
        number: 31,
        text: "Sketch the graph of y = |x + 3| and find the area of the region enclosed by the curve, x-axis, between x = -6 and x = 0, using integration.",
        marks: 3,
        category: "Short Answer",
        answer: "9 sq units"
      },
      {
        id: "m2025-s2-32",
        number: 32,
        text: "Differentiate tan⁻¹(√(1-x²)/x) w.r.t. cos⁻¹(2x√(1-x²)), x ∈ (1/√2, 1)",
        marks: 5,
        category: "Long Answer",
        answer: "-1/2"
      },
      {
        id: "m2025-s2-33",
        number: 33,
        text: "Find the absolute maximum and absolute minimum of function f(x) = 2x³ - 15x² + 36x + 1 on [1, 5].",
        marks: 5,
        category: "Long Answer",
        answer: "Find critical points and evaluate at endpoints."
      },
      {
        id: "m2025-s2-34",
        number: 34,
        text: "A school wants to allocate students into three clubs: Sports, Music and Drama. Conditions: Sports = Music + Drama; Music = 20 more than half of Sports; Total = 180. Find number of students in each club using matrix method.",
        marks: 5,
        category: "Long Answer",
        answer: "Form linear equations and solve using matrices."
      },
      {
        id: "m2025-s2-35",
        number: 35,
        text: "Find the image A' of the point A(1, 6, 3) in the line x/1 = (y-1)/2 = (z-2)/3. Also, find the equation of the line joining A and A'.",
        marks: 5,
        category: "Long Answer",
        answer: "Use perpendicular distance method."
      },
      {
        id: "m2025-s2-36",
        number: 36,
        text: "Case Study: A bank offers loan at fixed, floating and variable rates with probabilities 10%, 20%, 70%. Default probabilities are 5%, 3%, 1%. (i) Probability that a customer defaults? (ii) Probability that customer availed variable rate given they defaulted?",
        marks: 4,
        category: "Competency Based",
        answer: "Bayes' Theorem application."
      },
      {
        id: "m2025-s2-37",
        number: 37,
        text: "Case Study: A technical company is designing a rectangular solar panel installation on a roof using 300 metres of boundary material. The design includes a partition running parallel to one of the sides dividing the area into two sections. Let length of side perpendicular to partition be x and parallel be y. (i) Write equation for total boundary material. (ii) Write area function. (iii) Find critical points for maximum area.",
        marks: 4,
        category: "Competency Based",
        answer: "Optimization problem."
      },
      {
        id: "m2025-s2-38",
        number: 38,
        text: "Case Study: A class-room teacher writes relations on set A = {1, 2, 3}. R1 = {(2,3), (3,2)}, R2 = {(1,2), (1,3), (3,2)}, etc. (i) Identify relation which is reflexive, transitive but not symmetric. (ii) Identify relation which is reflexive and symmetric but not transitive. (iii) Identify relations which are symmetric but neither reflexive nor transitive.",
        marks: 4,
        category: "Competency Based",
        answer: "Relation properties analysis."
      }
    ]
  },
  {
    id: "c12-math-2025-set3",
    classLevel: "12",
    subject: "Mathematics",
    year: 2025,
    set: "Set 3",
    questions: [
      {
        id: "m2025-s3-1",
        number: 1,
        text: "If the feasible region of a linear programming problem with objective function Z = ax + by, is bounded, then which of the following is correct?",
        marks: 1,
        category: "MCQ",
        options: [
          "It will only have a maximum value.",
          "It will only have a minimum value.",
          "It will have both maximum and minimum values.",
          "It will have neither maximum nor minimum value."
        ],
        answer: "It will have both maximum and minimum values."
      },
      {
        id: "m2025-s3-2",
        number: 2,
        text: "The unit vector perpendicular to the vectors i - j and i + j is",
        marks: 1,
        category: "MCQ",
        options: ["k", "-k + j", "(i - j)/√2", "(i + j)/√2"],
        answer: "k"
      },
      {
        id: "m2025-s3-3",
        number: 3,
        text: "If ∫₀¹ (e^x / (1+x)) dx = α, then ∫₀¹ (e^x / (1+x)²) dx is equal to",
        marks: 1,
        category: "MCQ",
        options: ["α - 1 + e/2", "α + 1 - e/2", "α - 1 - e/2", "α + 1 + e/2"],
        answer: "α + 1 - e/2"
      },
      {
        id: "m2025-s3-4",
        number: 4,
        text: "If ∫ (2^(1/x) / x²) dx = k * 2^(1/x) + C, then k is equal to",
        marks: 1,
        category: "MCQ",
        options: ["-1/log 2", "-log 2", "-1", "1/2"],
        answer: "-1/log 2"
      },
      {
        id: "m2025-s3-5",
        number: 5,
        text: "If A = [[-1, 0, 0], [0, 1, 0], [0, 0, 1]], then A⁻¹ is",
        marks: 1,
        category: "MCQ",
        options: [
          "[[-1, 0, 0], [0, -1, 0], [0, 0, -1]]",
          "[[1, 0, 0], [0, -1, 0], [0, 0, -1]]",
          "[[-1, 0, 0], [0, -1, 0], [0, 0, 1]]",
          "[[-1, 0, 0], [0, 1, 0], [0, 0, 1]]"
        ],
        answer: "[[-1, 0, 0], [0, 1, 0], [0, 0, 1]]"
      },
      {
        id: "m2025-s3-6",
        number: 6,
        text: "If [[x+y, 3y], [3x, x+3]] = [[9, 4x+y], [x+6, y]], then (x - y) = ?",
        marks: 1,
        category: "MCQ",
        options: ["-7", "-3", "3", "7"],
        answer: "-3"
      },
      {
        id: "m2025-s3-7",
        number: 7,
        text: "Let M and N be two events such that P(M) = 0.6, P(N) = 0.2 and P(M ∩ N) = 0.5, then P(M'/N') is",
        marks: 1,
        category: "MCQ",
        options: ["7/8", "2/5", "1/2", "2/3"],
        answer: "7/8"
      },
      {
        id: "m2025-s3-8",
        number: 8,
        text: "Which of the following is not a homogeneous function of x and y?",
        marks: 1,
        category: "MCQ",
        options: ["y² - xy", "x - 3y", "sin²(y/x) + y/x", "tan x - sec y"],
        answer: "tan x - sec y"
      },
      {
        id: "m2025-s3-9",
        number: 9,
        text: "If vector a + b + c = 0, |a| = √37, |b| = 3 and |c| = 4, then angle between b and c is",
        marks: 1,
        category: "MCQ",
        options: ["π/6", "π/4", "π/3", "π/2"],
        answer: "π/3"
      },
      {
        id: "m2025-s3-10",
        number: 10,
        text: "If f(x) = |x| + |x - 1|, then which of the following is correct?",
        marks: 1,
        category: "MCQ",
        options: [
          "f(x) is both continuous and differentiable, at x = 0 and x = 1.",
          "f(x) is differentiable but not continuous, at x = 0 and x = 1.",
          "f(x) is continuous but not differentiable, at x = 0 and x = 1.",
          "f(x) is neither continuous nor differentiable, at x = 0 and x = 1."
        ],
        answer: "f(x) is continuous but not differentiable, at x = 0 and x = 1."
      },
      {
        id: "m2025-s3-11",
        number: 11,
        text: "A system of linear equations is represented as AX = B, where A is coefficient matrix, X is variable matrix and B is the constant matrix. Then the system of equations is",
        marks: 1,
        category: "MCQ",
        options: [
          "Consistent, if |A| ≠ 0, solution is given by X = BA⁻¹.",
          "Inconsistent if |A| = 0 and (adj A) B = 0.",
          "Inconsistent if |A| ≠ 0.",
          "May or may not be consistent if |A| = 0 and (adj A) B = 0."
        ],
        answer: "May or may not be consistent if |A| = 0 and (adj A) B = 0."
      },
      {
        id: "m2025-s3-12",
        number: 12,
        text: "The absolute maximum value of function f(x) = x³ - 3x + 2 in [0, 2] is :",
        marks: 1,
        category: "MCQ",
        options: ["0", "2", "4", "5"],
        answer: "4"
      },
      {
        id: "m2025-s3-13",
        number: 13,
        text: "The order and degree of differential function [1 + (dy/dx)²]⁵ = (d²y/dx²)² are",
        marks: 1,
        category: "MCQ",
        options: ["order 1, degree 1", "order 1, degree 2", "order 2, degree 1", "order 2, degree 2"],
        answer: "order 2, degree 2"
      },
      {
        id: "m2025-s3-14",
        number: 14,
        text: "The graph of a trigonometric function is as shown (sine wave). Which of the following will represent graph of its inverse?",
        marks: 1,
        category: "MCQ",
        options: ["Graph A (arcsin)", "Graph B", "Graph C", "Graph D"],
        answer: "Graph A (arcsin)"
      },
      {
        id: "m2025-s3-15",
        number: 15,
        text: "The corner points of the feasible region in graphical representation of a L.P.P. are (2, 72), (15, 20) and (40, 15). If Z = 18x + 9y be the objective function, then",
        marks: 1,
        category: "MCQ",
        options: [
          "Z is maximum at (2, 72), minimum at (15, 20)",
          "Z is maximum at (15, 20), minimum at (40, 15)",
          "Z is maximum at (40, 15), minimum at (15, 20)",
          "Z is maximum at (40, 15), minimum at (2, 72)"
        ],
        answer: "Z is maximum at (40, 15), minimum at (15, 20)"
      },
      {
        id: "m2025-s3-16",
        number: 16,
        text: "Let A = [[1, -2, -1], [0, 4, -1], [-3, 2, 1]], B = [[-2], [-5], [-7]], C = [9 8 7], which of the following is defined?",
        marks: 1,
        category: "MCQ",
        options: ["Only AB", "Only AC", "Only BA", "All AB, AC and BA"],
        answer: "Only AB"
      },
      {
        id: "m2025-s3-17",
        number: 17,
        text: "If A and B are invertible matrices, then which of the following is not correct?",
        marks: 1,
        category: "MCQ",
        options: [
          "(A + B)⁻¹ = B⁻¹ + A⁻¹",
          "(AB)⁻¹ = B⁻¹A⁻¹",
          "adj (A) = |A| A⁻¹",
          "|A⁻¹| = |A|⁻¹"
        ],
        answer: "(A + B)⁻¹ = B⁻¹ + A⁻¹"
      },
      {
        id: "m2025-s3-18",
        number: 18,
        text: "The area of the shaded region bounded by the curves y² = x, x = 4 and the x-axis is given by",
        marks: 1,
        category: "MCQ",
        options: ["∫₀⁴ x dx", "∫₀² y² dy", "2 ∫₀⁴ √x dx", "∫₀⁴ √x dx"],
        answer: "∫₀⁴ √x dx"
      },
      {
        id: "m2025-s3-19",
        number: 19,
        text: "Assertion (A): f(x) = {3x - 8, x ≤ 5; 2k, x > 5} is continuous at x = 5 for k = 7/2.\nReason (R): For a function f to be continuous at x = a, lim(x→a⁻) f(x) = lim(x→a⁺) f(x) = f(a).",
        marks: 1,
        category: "Assertion-Reason",
        answer: "Both Assertion (A) and Reason (R) are true and the Reason (R) is the correct explanation of the Assertion (A)."
      },
      {
        id: "m2025-s3-20",
        number: 20,
        text: "Assertion (A): Let Z be the set of integers. A function f: Z → Z defined as f(x) = 3x - 5, ∀x ∈ Z is a bijective.\nReason (R): A function is a bijective if it is both surjective and injective.",
        marks: 1,
        category: "Assertion-Reason",
        answer: "Assertion (A) is false, but Reason (R) is true."
      },
      {
        id: "m2025-s3-21",
        number: 21,
        text: "The diagonals of a parallelogram are given by a = 2i - j + k and b = i + 3j - k. Find the area of the parallelogram.",
        marks: 2,
        category: "Short Answer",
        answer: "1/2 |a x b|"
      },
      {
        id: "m2025-s3-22",
        number: 22,
        text: "Find the values of 'a' for which f(x) = √3 sin x - cos x - 2ax + b is decreasing on R.",
        marks: 2,
        category: "Short Answer",
        answer: "a ≥ 1"
      },
      {
        id: "m2025-s3-23",
        number: 23,
        text: "Two friends while flying kites from different locations, find the strings of their kites crossing each other. The strings can be represented by vectors a = 3i + j + 2k and b = 2i - 2j + 4k. Determine the angle formed between the kite strings. OR Find a vector of magnitude 21 units in the direction opposite to that of AB where A and B are the points A(2, 1, 3) and B(8, -1, 0) respectively.",
        marks: 2,
        category: "Short Answer",
        answer: "cos θ = (a.b)/(|a||b|) OR -18i + 6j + 9k"
      },
      {
        id: "m2025-s3-24",
        number: 24,
        text: "Solve for x: 2 tan⁻¹ x + sin⁻¹ (2x / (1+x²)) = 4√3",
        marks: 2,
        category: "Short Answer",
        answer: "x = √3"
      },
      {
        id: "m2025-s3-25",
        number: 25,
        text: "Differentiate 2cos²x w.r.t cos²x. OR If tan⁻¹ (x² + y²) = a², then find dy/dx.",
        marks: 2,
        category: "Short Answer",
        answer: "2 OR dy/dx = -x/y"
      },
      {
        id: "m2025-s3-26",
        number: 26,
        text: "Solve the following linear programming problem graphically : Maximize Z = 8x + 9y Subject to the constraints : 2x + 3y ≤ 6, 3x - 2y ≤ 6, y ≤ 1, x ≥ 0, y ≥ 0",
        marks: 3,
        category: "Short Answer",
        answer: "Graph constraints and find corner points."
      },
      {
        id: "m2025-s3-27",
        number: 27,
        text: "Find: ∫ (2x - 1) / ((x-1)(x+2)(x-3)) dx OR Evaluate: ∫₀⁵ (|x - 1| + |x - 2| + |x - 5|) dx",
        marks: 3,
        category: "Short Answer",
        answer: "Partial fractions OR Split integrals at 1, 2, 5."
      },
      {
        id: "m2025-s3-28",
        number: 28,
        text: "A spherical medicine ball when dropped in water dissolves in such a way that the rate of decrease of volume at any instant is proportional to its surface area. Calculate the rate of decrease of its radius.",
        marks: 3,
        category: "Short Answer",
        answer: "Constant rate"
      },
      {
        id: "m2025-s3-29",
        number: 29,
        text: "Sketch the graph of y = |x + 3| and find the area of the region enclosed by the curve, x-axis, between x = -6 and x = 0, using integration.",
        marks: 3,
        category: "Short Answer",
        answer: "9 sq units"
      },
      {
        id: "m2025-s3-30",
        number: 30,
        text: "Verify that lines given by r = (1 - λ)i + (λ - 2)j + (3 - 2λ)k and r = (μ + 1)i + (2μ - 1)j - (2μ + 1)k are skew lines. Hence, find shortest distance between the lines. OR During a cricket match, the position of the bowler, the wicket keeper and the leg slip fielder are in a line given by B = 2i + 8j, W = 6i + 12j and F = 12i + 18j respectively. Calculate the ratio in which the wicketkeeper divides the line segment joining the bowler and the leg slip fielder.",
        marks: 3,
        category: "Short Answer",
        answer: "Shortest distance formula OR Section formula."
      },
      {
        id: "m2025-s3-31",
        number: 31,
        text: "The probability distribution for the number of students being absent in a class on a Saturday is as follows: X: 0, 2, 4, 5; P(X): p, 2p, 3p, p. (i) Calculate p. (ii) Calculate the mean of the number of absent students on Saturday. OR For the vacancy advertised in the newspaper, 3000 candidates submitted their applications. From the data it was revealed that two third of the total applicants were females and other were males. The selection for the job was done through a written test. The performance of the applicants indicates that the probability of a male getting a distinction in written test is 0.4 and that a female getting a distinction is 0.35. Find the probability that the candidate chosen at random will have a distinction in the written test.",
        marks: 3,
        category: "Short Answer",
        answer: "(i) p=1/7 (ii) Mean=23/7 OR Total Probability"
      },
      {
        id: "m2025-s3-32",
        number: 32,
        text: "A school wants to allocate students into three clubs : Sports, Music and Drama, under following conditions : The number of students in Sports club should be equal to the sum of the number of students in Music and Drama club. The number of students in Music club should be 20 more than half the number of students in Sports club. The total number of students to be allocated in all three clubs are 180. Find the number of students allocated to different clubs, using matrix method.",
        marks: 5,
        category: "Long Answer",
        answer: "S=90, M=65, D=25"
      },
      {
        id: "m2025-s3-33",
        number: 33,
        text: "Find: ∫ sin⁻¹(√(x / (a+x))) dx.",
        marks: 5,
        category: "Long Answer",
        answer: "Put x = a tan²θ"
      },
      {
        id: "m2025-s3-34",
        number: 34,
        text: "If √(1-x²) + √(1-y²) = a(x-y), then prove that dy/dx = √(1-y²) / √(1-x²). OR If x = a(cos θ + log tan(θ/2)) and y = a sin θ, then find d²y/dx² at θ = π/4.",
        marks: 5,
        category: "Long Answer",
        answer: "Differentiation"
      },
      {
        id: "m2025-s3-35",
        number: 35,
        text: "Find the image A' of the point A(1, 6, 3) in the line x/1 = (y-1)/2 = (z-2)/3. Also, find the equation of the line joining A and A'. OR Find a point P on the line (x+5)/1 = (y+3)/4 = (z-6)/-9 such that its distance from point Q(2, 4, -1) is 7 units. Also, find the equation of line joining P and Q.",
        marks: 5,
        category: "Long Answer",
        answer: "Image point method OR Distance formula"
      },
      {
        id: "m2025-s3-36",
        number: 36,
        text: "Case Study: A class-room teacher is keen to assess the learning of her students the concept of \"relations\" taught to them. She writes the following five relations each defined on the set A = {1, 2, 3} : R1 = {(2, 3), (3, 2)}; R2 = {(1, 2), (1, 3), (3, 2)}; R3 = {(1, 2), (2, 1), (1, 1)}; R4 = {(1, 1), (1, 2), (3, 3), (2, 2)}; R5 = {(1, 1), (1, 2), (3, 3), (2, 2), (2, 1), (2, 3), (3, 2)}. (i) Identify the relation which is reflexive, transitive but not symmetric. (ii) Identify the relation which is reflexive and symmetric but not transitive. (iii) (a) Identify the relations which are symmetric but neither reflexive nor transitive. OR (iii) (b) What pairs should be added to the relation R2 to make it an equivalence relation?",
        marks: 4,
        category: "Competency Based",
        answer: "(i) R4 (ii) R5 (iii)(a) R1, R3"
      },
      {
        id: "m2025-s3-37",
        number: 37,
        text: "Case Study: A bank offers loan to its customers on different types of interest namely, fixed rate, floating rate and variable rate. From the past data with the bank, it is known that a customer avails loan on fixed rate, floating rate or variable rate with probabilities 10%, 20% and 70% respectively. A customer after availing loan can pay the loan or default on loan repayment. The bank data suggests that the probability that a person defaults on loan after availing it at fixed rate, floating rate and variable rate is 5%, 3% and 1% respectively. (i) What is the probability that a customer after availing the loan will default on the loan repayment? (ii) A customer after availing the loan, defaults on loan repayment. What is the probability that he availed the loan at a variable rate of interest?",
        marks: 4,
        category: "Competency Based",
        answer: "(i) 0.018 (ii) 7/18"
      },
      {
        id: "m2025-s3-38",
        number: 38,
        text: "Case Study: A technical company is designing a rectangular solar panel installation on a roof using 300 metres of boundary material. The design includes a partition running parallel to one of the sides dividing the area (roof) into two sections. Let the length of the side perpendicular to the partition be x metres and with parallel to the partition be y metres. (i) Write the equation for the total boundary material used in the boundary and parallel to the partition in terms of x and y. (ii) Write the area of the solar panel as a function of x. (iii) (a) Find the critical points of the area function. Use second derivative test to determine critical points at the maximum area. Also, find the maximum area. OR (iii) (b) Using first derivative test, calculate the maximum area the company can enclose with the 300 metres of boundary material, considering the parallel partition.",
        marks: 4,
        category: "Competency Based",
        answer: "(i) 2x + 3y = 300 (ii) A = x(300-2x)/3"
      }
    ]
  },
  // 2024
  {
    id: "c12-math-2024-set1",
    classLevel: "12",
    subject: "Mathematics",
    year: 2024,
    set: "Set 1",
    questions: [
      {
        id: "m2024-s1-1",
        number: 1,
        text: "A function f : R₊ → R (where R₊ is the set of all non-negative real numbers) defined by f(x) = 4x + 3 is :",
        options: [
          "one-one but not onto",
          "onto but not one-one",
          "both one-one and onto",
          "neither one-one nor onto"
        ],
        marks: 1,
        category: "MCQ",
        answer: "one-one but not onto"
      },
      {
        id: "m2024-s1-2",
        number: 2,
        text: "If a matrix has 36 elements, the number of possible orders it can have, is :",
        options: [
          "13",
          "3",
          "5",
          "9"
        ],
        marks: 1,
        category: "MCQ",
        answer: "5"
      },
      {
        id: "m2024-s1-3",
        number: 3,
        text: "Which of the following statements is true for the function f(x) = { x² + 3, x ≠ 0; 1, x = 0 }?",
        options: [
          "f(x) is continuous and differentiable ∀ x ∈ R",
          "f(x) is continuous ∀ x ∈ R",
          "f(x) is continuous and differentiable ∀ x ∈ R - {0}",
          "f(x) is discontinuous at infinitely many points"
        ],
        marks: 1,
        category: "MCQ",
        answer: "f(x) is continuous and differentiable ∀ x ∈ R - {0}"
      },
      {
        id: "m2024-s1-4",
        number: 4,
        text: "Let f(x) be a continuous function on [a, b] and differentiable on (a, b). Then, this function f(x) is strictly increasing in (a, b) if",
        options: [
          "f'(x) < 0, ∀ x ∈ (a, b)",
          "f'(x) > 0, ∀ x ∈ (a, b)",
          "f'(x) = 0, ∀ x ∈ (a, b)",
          "f'(x) > 0, ∀ x ∈ (a, b)"
        ],
        marks: 1,
        category: "MCQ",
        answer: "f'(x) > 0, ∀ x ∈ (a, b)"
      },
      {
        id: "m2024-s1-5",
        number: 5,
        text: "If [x+y 2; 5 xy] = [6 2; 5 8], then the value of (24/x + 24/y) is :",
        options: [
          "7",
          "6",
          "8",
          "18"
        ],
        marks: 1,
        category: "MCQ",
        answer: "6"
      },
      {
        id: "m2024-s1-6",
        number: 6,
        text: "∫ₐᵇ f(x) dx is equal to :",
        options: [
          "∫ₐᵇ f(a - x) dx",
          "∫ₐᵇ f(a + b - x) dx",
          "∫ₐᵇ f(x - (a + b)) dx",
          "∫ₐᵇ f((a - x) + (b - x)) dx"
        ],
        marks: 1,
        category: "MCQ",
        answer: "∫ₐᵇ f(a + b - x) dx"
      },
      {
        id: "m2024-s1-7",
        number: 7,
        text: "Let θ be the angle between two unit vectors â and b̂ such that sin θ = 3/5. Then, â . b̂ is equal to :",
        options: [
          "± 3/5",
          "± 3/4",
          "± 4/5",
          "± 4/3"
        ],
        marks: 1,
        category: "MCQ",
        answer: "± 4/5"
      },
      {
        id: "m2024-s1-8",
        number: 8,
        text: "The integrating factor of the differential equation (1 - x²) dy/dx + xy = ax, -1 < x < 1, is :",
        options: [
          "1 / (x² - 1)",
          "1 / √(x² - 1)",
          "1 / (1 - x²)",
          "1 / √(1 - x²)"
        ],
        marks: 1,
        category: "MCQ",
        answer: "1 / √(1 - x²)"
      },
      {
        id: "m2024-s1-9",
        number: 9,
        text: "If the direction cosines of a line are √3 k, √3 k, √3 k, then the value of k is :",
        options: [
          "± 1",
          "± √3",
          "± 3",
          "± 1/3"
        ],
        marks: 1,
        category: "MCQ",
        answer: "± 1/3"
      },
      {
        id: "m2024-s1-10",
        number: 10,
        text: "A linear programming problem deals with the optimization of a/an :",
        options: [
          "logarithmic function",
          "linear function",
          "quadratic function",
          "exponential function"
        ],
        marks: 1,
        category: "MCQ",
        answer: "linear function"
      },
      {
        id: "m2024-s1-11",
        number: 11,
        text: "If P(A|B) = P(A'|B), then which of the following statements is true ?",
        options: [
          "P(A) = P(A')",
          "P(A) = 2 P(B)",
          "P(A ∩ B) = 1/2 P(B)",
          "P(A ∩ B) = 2 P(B)"
        ],
        marks: 1,
        category: "MCQ",
        answer: "P(A ∩ B) = 1/2 P(B)"
      },
      {
        id: "m2024-s1-12",
        number: 12,
        text: "| x+1  x-1 |\n| x²+x+1 x²-x+1 | is equal to :",
        options: [
          "2x³",
          "2",
          "0",
          "2x³ - 2"
        ],
        marks: 1,
        category: "MCQ",
        answer: "2x³ - 2"
      },
      {
        id: "m2024-s1-13",
        number: 13,
        text: "The derivative of sin(x²) w.r.t. x, at x = √π is :",
        options: [
          "1",
          "-1",
          "-2√π",
          "2√π"
        ],
        marks: 1,
        category: "MCQ",
        answer: "-2√π"
      },
      {
        id: "m2024-s1-14",
        number: 14,
        text: "The order and degree of the differential equation [1 + (dy/dx)²]^(2/3) = d²y/dx² respectively are :",
        options: [
          "1, 2",
          "2, 3",
          "2, 1",
          "2, 6"
        ],
        marks: 1,
        category: "MCQ",
        answer: "2, 3"
      },
      {
        id: "m2024-s1-15",
        number: 15,
        text: "The vector with terminal point A(2, -3, 5) and initial point B(3, -4, 7) is :",
        options: [
          "î - ĵ + 2k̂",
          "î + ĵ + 2k̂",
          "-î - ĵ - 2k̂",
          "-î + ĵ - 2k̂"
        ],
        marks: 1,
        category: "MCQ",
        answer: "-î + ĵ - 2k̂"
      },
      {
        id: "m2024-s1-16",
        number: 16,
        text: "The distance of point P(a, b, c) from y-axis is :",
        options: [
          "b",
          "b²",
          "√(a² + c²)",
          "a² + c²"
        ],
        marks: 1,
        category: "MCQ",
        answer: "√(a² + c²)"
      },
      {
        id: "m2024-s1-17",
        number: 17,
        text: "The number of corner points of the feasible region determined by constraints x ≥ 0, y ≥ 0, x + y ≥ 4 is :",
        options: [
          "0",
          "1",
          "2",
          "3"
        ],
        marks: 1,
        category: "MCQ",
        answer: "2"
      },
      {
        id: "m2024-s1-18",
        number: 18,
        text: "If A and B are two non-zero square matrices of same order such that (A + B)² = A² + B², then :",
        options: [
          "AB = O",
          "AB = -BA",
          "BA = O",
          "AB = BA"
        ],
        marks: 1,
        category: "MCQ",
        answer: "AB = -BA"
      },
      {
        id: "m2024-s1-19",
        number: 19,
        text: "Assertion (A): For matrix A = [1 cos θ 1; -cos θ 1 cos θ; -1 -cos θ 1], where θ ∈ [0, 2π], |A| ∈ [2, 4].\nReason (R): cos θ ∈ [-1, 1], ∀ θ ∈ [0, 2π].",
        options: [
          "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of the Assertion (A).",
          "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of the Assertion (A).",
          "Assertion (A) is true, but Reason (R) is false.",
          "Assertion (A) is false, but Reason (R) is true."
        ],
        marks: 1,
        category: "Assertion-Reason",
        answer: "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of the Assertion (A)."
      },
      {
        id: "m2024-s1-20",
        number: 20,
        text: "Assertion (A): A line in space cannot be drawn perpendicular to x, y and z axes simultaneously.\nReason (R): For any line making angles, α, β, γ with the positive directions of x, y and z axes respectively, cos²α + cos²β + cos²γ = 1.",
        options: [
          "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of the Assertion (A).",
          "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of the Assertion (A).",
          "Assertion (A) is true, but Reason (R) is false.",
          "Assertion (A) is false, but Reason (R) is true."
        ],
        marks: 1,
        category: "Assertion-Reason",
        answer: "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of the Assertion (A)."
      },
      {
        id: "m2024-s1-21",
        number: 21,
        text: "(a) Check whether the function f(x) = x²|x| is differentiable at x = 0 or not.\nOR\n(b) If y = √(tan √x), prove that √x dy/dx = (1 + y⁴) / 4y.",
        marks: 2,
        category: "Very Short Answer",
        answer: "Differentiable at x=0 OR Proof"
      },
      {
        id: "m2024-s1-22",
        number: 22,
        text: "Show that the function f(x) = 4x³ - 18x² + 27x - 7 has neither maxima nor minima.",
        marks: 2,
        category: "Very Short Answer",
        answer: "Proof"
      },
      {
        id: "m2024-s1-23",
        number: 23,
        text: "(a) Find: ∫ x √(1 + 2x) dx\nOR\n(b) Evaluate: ∫₀^(π/4) (sin √x) / √x dx",
        marks: 2,
        category: "Very Short Answer",
        answer: "(1/15)(1+2x)^(5/2) - (1/6)(1+2x)^(3/2) + C OR 2 - √2"
      },
      {
        id: "m2024-s1-24",
        number: 24,
        text: "If a⃗ and b⃗ are two non-zero vectors such that (a⃗ + b⃗) ⊥ a⃗ and (2a⃗ + b⃗) ⊥ b⃗, then prove that |b⃗| = √2 |a⃗|.",
        marks: 2,
        category: "Very Short Answer",
        answer: "Proof"
      },
      {
        id: "m2024-s1-25",
        number: 25,
        text: "In the given figure, ABCD is a parallelogram. If AB⃗ = 2î - 4ĵ + 5k̂ and DB⃗ = 3î - 6ĵ + 2k̂, then find AD⃗ and hence find the area of parallelogram ABCD.",
        marks: 2,
        category: "Very Short Answer",
        answer: "AD = i - 2j - 3k, Area = √469 sq units"
      },
      {
        id: "m2024-s1-26",
        number: 26,
        text: "(a) A relation R on set A = {1, 2, 3, 4, 5} is defined as R = {(x, y) : |x² - y²| < 8}. Check whether the relation R is reflexive, symmetric and transitive.\nOR\n(b) A function f is defined from R → R as f(x) = ax + b, such that f(1) = 1 and f(2) = 3. Find function f(x). Hence, check whether function f(x) is one-one and onto or not.",
        marks: 3,
        category: "Short Answer",
        answer: "(a) Reflexive, Symmetric, Not Transitive OR (b) f(x) = 2x - 1, One-one and Onto"
      },
      {
        id: "m2024-s1-27",
        number: 27,
        text: "(a) If √(1-x²) + √(1-y²) = a(x - y), prove that dy/dx = √(1-y²) / √(1-x²).\nOR\n(b) If y = (tan x)^x, then find dy/dx.",
        marks: 3,
        category: "Short Answer",
        answer: "Proof OR (tan x)^x [log(tan x) + 2x cosec 2x]"
      },
      {
        id: "m2024-s1-28",
        number: 28,
        text: "(a) Find: ∫ x² / ((x² + 4)(x² + 9)) dx\nOR\n(b) Evaluate: ∫₁³ (|x - 1| + |x - 2| + |x - 3|) dx",
        marks: 3,
        category: "Short Answer",
        answer: "(a) (3/5)tan⁻¹(x/3) - (2/5)tan⁻¹(x/2) + C OR (b) 5"
      },
      {
        id: "m2024-s1-29",
        number: 29,
        text: "Find the particular solution of the differential equation given by x² dy/dx - xy = x² cos²(y/2x), given that when x = 1, y = π/2.",
        marks: 3,
        category: "Short Answer",
        answer: "tan(y/2x) = (1/2)log|x| + 1"
      },
      {
        id: "m2024-s1-30",
        number: 30,
        text: "Solve the following linear programming problem graphically : Maximise z = 500x + 300y, subject to constraints x + 2y ≤ 12, 2x + y ≤ 12, 4x + 5y ≥ 20, x ≥ 0, y ≥ 0.",
        marks: 3,
        category: "Short Answer",
        answer: "Max Z = 3000 at (0, 6) and (6, 0)"
      },
      {
        id: "m2024-s1-31",
        number: 31,
        text: "E and F are two independent events such that P(Ē) = 0.6 and P(E ∪ F) = 0.6. Find P(F) and P(Ē ∪ F̄).",
        marks: 3,
        category: "Short Answer",
        answer: "P(F) = 1/3, P(Ē ∪ F̄) = 13/15"
      },
      {
        id: "m2024-s1-32",
        number: 32,
        text: "(a) If A = [1 -2 0; 2 -1 -1; 0 -2 1], find A⁻¹ and use it to solve the following system of equations : x - 2y = 10, 2x - y - z = 8, -2y + z = 7.\nOR\n(b) If A = [-1 a 2; 1 2 x; 3 1 1] and A⁻¹ = [1 -1 1; -8 7 -5; b y 3], find the value of (a + x) - (b + y).",
        marks: 5,
        category: "Long Answer",
        answer: "(a) x=0, y=-5, z=-3 OR (b) 2"
      },
      {
        id: "m2024-s1-33",
        number: 33,
        text: "(a) Evaluate: ∫₀^π (sin x + cos x) / (9 + 16 sin 2x) dx\nOR\n(b) Evaluate: ∫₀^(π/2) sin 2x tan⁻¹(sin x) dx",
        marks: 5,
        category: "Long Answer",
        answer: "(a) (1/20)log 3 OR (b) (π/2) - 1"
      },
      {
        id: "m2024-s1-34",
        number: 34,
        text: "Using integration, find the area of the ellipse x²/16 + y²/4 = 1, included between the lines x = -2 and x = 2.",
        marks: 5,
        category: "Long Answer",
        answer: "((4π)/3 + 2√3) sq units"
      },
      {
        id: "m2024-s1-35",
        number: 35,
        text: "The image of point P(x, y, z) with respect to line x/1 = (y-1)/2 = (z-2)/3 is P'(1, 0, 7). Find the coordinates of point P.",
        marks: 5,
        category: "Long Answer",
        answer: "P(1, 6, 3)"
      },
      {
        id: "m2024-s1-36",
        number: 36,
        text: "Case Study - 1: The traffic police has installed Over Speed Violation Detection (OSVD) system at various locations in a city... \n(i) Express θ in terms of height of the camera installed on the pole and x.\n(ii) Find dθ/dx.\n(iii) (a) Find the rate of change of angle of elevation with respect to time at an instant when the car is 50 m away from the pole.\nOR\n(iii) (b) If the rate of change of angle of elevation with respect to time of another car at a distance of 50 m from the base of the pole is 3/101 rad/s, then find the speed of the car.",
        marks: 4,
        category: "Competency Based",
        answer: "(i) θ = tan⁻¹(5/x) (ii) -5/(x² + 25) (iii)(a) -4/101 rad/s OR (iii)(b) 15 m/s"
      },
      {
        id: "m2024-s1-37",
        number: 37,
        text: "Case Study - 2: According to recent research, air turbulence has increased in various regions around the world due to climate change... \n(i) Find the probability that an airplane reached its destination late.\n(ii) If the airplane reached its destination late, find the probability that it was due to moderate turbulence.",
        marks: 4,
        category: "Competency Based",
        answer: "(i) 109/300 (ii) 37/109"
      },
      {
        id: "m2024-s1-38",
        number: 38,
        text: "Case Study - 3: If a function f : X → Y defined as f(x) = y is one-one and onto... \n(i) If A is the interval other than principal value branch, give an example of one such interval.\n(ii) If sin⁻¹(x) is defined from [-1, 1] to its principal value branch, find the value of sin⁻¹(-1/2) - sin⁻¹(1).\n(iii) (a) Draw the graph of sin⁻¹ x from [-1, 1] to its principal value branch.\nOR\n(iii) (b) Find the domain and range of f(x) = 2 sin⁻¹(1 - x).",
        marks: 4,
        category: "Competency Based",
        answer: "(i) [π/2, 3π/2] (ii) -2π/3 (iii)(b) Domain: [0, 2], Range: [-π, π]"
      }
    ]
  },
  { id: "c12-math-2024-set3", classLevel: "12", subject: "Mathematics", year: 2024, set: "Set 3", questions: [] },
  // 2023
  { id: "c12-math-2023-set1", classLevel: "12", subject: "Mathematics", year: 2023, set: "Set 1", questions: [] },
  { id: "c12-math-2023-set2", classLevel: "12", subject: "Mathematics", year: 2023, set: "Set 2", questions: [] },
  { id: "c12-math-2023-set3", classLevel: "12", subject: "Mathematics", year: 2023, set: "Set 3", questions: [] },
  // 2022
  { id: "c12-math-2022-set1", classLevel: "12", subject: "Mathematics", year: 2022, set: "Set 1", questions: [] },
  { id: "c12-math-2022-set2", classLevel: "12", subject: "Mathematics", year: 2022, set: "Set 2", questions: [] },
  { id: "c12-math-2022-set3", classLevel: "12", subject: "Mathematics", year: 2022, set: "Set 3", questions: [] },
  // 2021
  { id: "c12-math-2021-set1", classLevel: "12", subject: "Mathematics", year: 2021, set: "Set 1", questions: [] },
  { id: "c12-math-2021-set2", classLevel: "12", subject: "Mathematics", year: 2021, set: "Set 2", questions: [] },
  { id: "c12-math-2021-set3", classLevel: "12", subject: "Mathematics", year: 2021, set: "Set 3", questions: [] },
  // 2020
  { id: "c12-math-2020-set1", classLevel: "12", subject: "Mathematics", year: 2020, set: "Set 1", questions: [] },
  { id: "c12-math-2020-set2", classLevel: "12", subject: "Mathematics", year: 2020, set: "Set 2", questions: [] },
  { id: "c12-math-2020-set3", classLevel: "12", subject: "Mathematics", year: 2020, set: "Set 3", questions: [] },
  // 2019
  { id: "c12-math-2019-set1", classLevel: "12", subject: "Mathematics", year: 2019, set: "Set 1", questions: [] },
  { id: "c12-math-2019-set2", classLevel: "12", subject: "Mathematics", year: 2019, set: "Set 2", questions: [] },
  { id: "c12-math-2019-set3", classLevel: "12", subject: "Mathematics", year: 2019, set: "Set 3", questions: [] },
  // 2018
  { id: "c12-math-2018-set1", classLevel: "12", subject: "Mathematics", year: 2018, set: "Set 1", questions: [] },
  { id: "c12-math-2018-set2", classLevel: "12", subject: "Mathematics", year: 2018, set: "Set 2", questions: [] },
  { id: "c12-math-2018-set3", classLevel: "12", subject: "Mathematics", year: 2018, set: "Set 3", questions: [] },
  // 2017
  { id: "c12-math-2017-set1", classLevel: "12", subject: "Mathematics", year: 2017, set: "Set 1", questions: [] },
  { id: "c12-math-2017-set2", classLevel: "12", subject: "Mathematics", year: 2017, set: "Set 2", questions: [] },
  { id: "c12-math-2017-set3", classLevel: "12", subject: "Mathematics", year: 2017, set: "Set 3", questions: [] },
  // 2016
  { id: "c12-math-2016-set1", classLevel: "12", subject: "Mathematics", year: 2016, set: "Set 1", questions: [] },
  { id: "c12-math-2016-set2", classLevel: "12", subject: "Mathematics", year: 2016, set: "Set 2", questions: [] },
  { id: "c12-math-2016-set3", classLevel: "12", subject: "Mathematics", year: 2016, set: "Set 3", questions: [] },
  // 2015
  { id: "c12-math-2015-set1", classLevel: "12", subject: "Mathematics", year: 2015, set: "Set 1", questions: [] },
  { id: "c12-math-2015-set2", classLevel: "12", subject: "Mathematics", year: 2015, set: "Set 2", questions: [] },
  { id: "c12-math-2015-set3", classLevel: "12", subject: "Mathematics", year: 2015, set: "Set 3", questions: [] },
  {
    id: "c12-math-2024-set2",
    classLevel: "12",
    subject: "Mathematics",
    year: 2024,
    set: "Set 2",
    questions: [
      {
        id: "m2024-s2-1",
        number: 1,
        text: "Let θ be the angle between two unit vectors a and b such that sin θ = 3/5. Then, a . b is equal to:",
        marks: 1,
        category: "MCQ",
        options: ["± 3/5", "± 3/4", "± 4/5", "± 4/3"],
        answer: "± 4/5"
      },
      {
        id: "m2024-s2-2",
        number: 2,
        text: "The integrating factor of the differential equation x(dy/dx) - y = x⁴ - 3x is:",
        marks: 1,
        category: "MCQ",
        options: ["x", "-x", "x⁻¹", "log(x⁻¹)"],
        answer: "x⁻¹"
      },
      {
        id: "m2024-s2-3",
        number: 3,
        text: "If the direction cosines of a line are √3k, √3k, √3k, then the value of k is:",
        marks: 1,
        category: "MCQ",
        options: ["± 1", "± √3", "± 3", "± 1/3"],
        answer: "± 1/3"
      },
      {
        id: "m2024-s2-4",
        number: 4,
        text: "A linear programming problem deals with the optimization of a/an:",
        marks: 1,
        category: "MCQ",
        options: ["logarithmic function", "linear function", "quadratic function", "exponential function"],
        answer: "linear function"
      },
      {
        id: "m2024-s2-5",
        number: 5,
        text: "If P(A|B) = P(A'|B), then which of the following statements is true?",
        marks: 1,
        category: "MCQ",
        options: ["P(A) = P(A')", "P(A) = 2P(B)", "P(A ∩ B) = 1/2 P(B)", "P(A ∩ B) = 2P(B)"],
        answer: "P(A ∩ B) = 1/2 P(B)"
      },
      {
        id: "m2024-s2-6",
        number: 6,
        text: "If a_ij and A_ij represent the (ij)th element and its cofactor of matrix [[2, -3, 5], [6, 0, 4], [1, 5, -7]] respectively, then the value of a₁₁A₂₁ + a₁₂A₂₂ + a₁₃A₂₃ is:",
        marks: 1,
        category: "MCQ",
        options: ["0", "-28", "114", "-114"],
        answer: "0"
      },
      {
        id: "m2024-s2-7",
        number: 7,
        text: "The derivative of sin(x²) w.r.t. x, at x = √π is:",
        marks: 1,
        category: "MCQ",
        options: ["1", "-1", "-2√π", "2√π"],
        answer: "-2√π"
      },
      {
        id: "m2024-s2-8",
        number: 8,
        text: "The order and degree of the differential equation [1 + (dy/dx)²]³ = d²y/dx² respectively are:",
        marks: 1,
        category: "MCQ",
        options: ["1, 2", "2, 3", "2, 1", "2, 6"],
        answer: "2, 1"
      },
      {
        id: "m2024-s2-9",
        number: 9,
        text: "The vector with terminal point A(2, -3, 5) and initial point B(3, -4, 7) is:",
        marks: 1,
        category: "MCQ",
        options: ["i - j + 2k", "i + j + 2k", "-i - j - 2k", "-i + j - 2k"],
        answer: "-i + j - 2k"
      },
      {
        id: "m2024-s2-10",
        number: 10,
        text: "The distance of point P(a, b, c) from y-axis is:",
        marks: 1,
        category: "MCQ",
        options: ["b", "b²", "√(a² + c²)", "a² + c²"],
        answer: "√(a² + c²)"
      },
      {
        id: "m2024-s2-11",
        number: 11,
        text: "The number of corner points of the feasible region determined by constraints x ≥ 0, y ≥ 0, x + y ≥ 4 is:",
        marks: 1,
        category: "MCQ",
        options: ["0", "1", "2", "3"],
        answer: "2"
      },
      {
        id: "m2024-s2-12",
        number: 12,
        text: "If A and B are two non-zero square matrices of same order such that (A + B)² = A² + B², then:",
        marks: 1,
        category: "MCQ",
        options: ["AB = O", "AB = -BA", "BA = O", "AB = BA"],
        answer: "AB = -BA"
      },
      {
        id: "m2024-s2-13",
        number: 13,
        text: "A relation R defined on set A = {x : x ∈ Z and 0 ≤ x ≤ 10} as R = {(x, y) : x = y} is given to be an equivalence relation. The number of equivalence classes is:",
        marks: 1,
        category: "MCQ",
        options: ["1", "2", "10", "11"],
        answer: "11"
      },
      {
        id: "m2024-s2-14",
        number: 14,
        text: "If a matrix has 36 elements, the number of possible orders it can have, is:",
        marks: 1,
        category: "MCQ",
        options: ["13", "3", "5", "9"],
        answer: "9"
      },
      {
        id: "m2024-s2-15",
        number: 15,
        text: "The number of points, where f(x) = [x], 0 < x < 3 ([.] denotes greatest integer function) is not differentiable is:",
        marks: 1,
        category: "MCQ",
        options: ["1", "2", "3", "4"],
        answer: "2"
      },
      {
        id: "m2024-s2-16",
        number: 16,
        text: "Let f(x) be a continuous function on [a, b] and differentiable on (a, b). Then, this function f(x) is strictly increasing in (a, b) if:",
        marks: 1,
        category: "MCQ",
        options: ["f'(x) < 0, ∀ x ∈ (a, b)", "f'(x) > 0, ∀ x ∈ (a, b)", "f'(x) = 0, ∀ x ∈ (a, b)", "f(x) > 0, ∀ x ∈ (a, b)"],
        answer: "f'(x) > 0, ∀ x ∈ (a, b)"
      },
      {
        id: "m2024-s2-17",
        number: 17,
        text: "If [[x+y, 2], [5, xy]] = [[6, 2], [5, 8]], then the value of (24/x + 24/y) is:",
        marks: 1,
        category: "MCQ",
        options: ["7", "6", "8", "18"],
        answer: "18"
      },
      {
        id: "m2024-s2-18",
        number: 18,
        text: "If ∫₀ᵃ 1/(4+x²) dx = π/6, then the value of 'a' is:",
        marks: 1,
        category: "MCQ",
        options: ["2/3", "2√3", "3", "1/√3"],
        answer: "2√3"
      },
      {
        id: "m2024-s2-19",
        number: 19,
        text: "Assertion (A): A line in space cannot be drawn perpendicular to x, y and z axes simultaneously.\nReason (R): For any line making angles, α, β, γ with the positive directions of x, y and z axes respectively, cos²α + cos²β + cos²γ = 1.",
        marks: 1,
        category: "Assertion-Reason",
        answer: "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of the Assertion (A)."
      },
      {
        id: "m2024-s2-20",
        number: 20,
        text: "Assertion (A): For matrix A = [[1, cos θ, 1], [-cos θ, 1, cos θ], [-1, -cos θ, 1]], where θ ∈ [0, 2π], |A| ∈ [2, 4].\nReason (R): cos θ ∈ [-1, 1], ∀ θ ∈ [0, 2π].",
        marks: 1,
        category: "Assertion-Reason",
        answer: "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of the Assertion (A)."
      },
      {
        id: "m2024-s2-21",
        number: 21,
        text: "(a) Find: ∫ x√(1 + 2x) dx\nOR\n(b) Evaluate: ∫₀^(π/4) (sin√x / √x) dx",
        marks: 2,
        category: "Very Short Answer",
        answer: "(a) Let 1+2x = t², dx = t dt. ∫ ((t²-1)/2) * t * t dt = 1/2 ∫ (t⁴ - t²) dt = 1/2 [t⁵/5 - t³/3] + C. Substitute t = √(1+2x).\n(b) Let √x = t, dx = 2t dt. ∫₀^(π/2) (sin t / t) * 2t dt = 2 ∫₀^(π/2) sin t dt = 2[-cos t]₀^(π/2) = 2(0 - (-1)) = 2."
      },
      {
        id: "m2024-s2-22",
        number: 22,
        text: "If a and b are two non-zero vectors such that (a + b) ⊥ a and (2a + b) ⊥ b, then prove that |b| = √2 |a|.",
        marks: 2,
        category: "Very Short Answer",
        answer: "(a+b).a = 0 => |a|² + a.b = 0.\n(2a+b).b = 0 => 2a.b + |b|² = 0.\nFrom first, a.b = -|a|². Substitute in second: 2(-|a|²) + |b|² = 0 => |b|² = 2|a|² => |b| = √2|a|."
      },
      {
        id: "m2024-s2-23",
        number: 23,
        text: "In the given figure, ABCD is a parallelogram. If AB = 2i - 4j + 5k and DB = 3i - 6j + 2k, then find AD and hence find the area of parallelogram ABCD.",
        marks: 2,
        category: "Very Short Answer",
        answer: "AD = AB + BD = AB - DB = (2i - 4j + 5k) - (3i - 6j + 2k) = -i + 2j + 3k.\nArea = |AB x AD|. AB x AD = |i j k; 2 -4 5; -1 2 3| = i(-12-10) - j(6+5) + k(4-4) = -22i - 11j.\nArea = √((-22)² + (-11)²) = 11√(4+1) = 11√5 sq units."
      },
      {
        id: "m2024-s2-24",
        number: 24,
        text: "(a) If y = √(cos x + y), prove that dy/dx = sin x / (1 - 2y).\nOR\n(b) Show that the function f(x) = |x|³ is differentiable at all points of its domain.",
        marks: 2,
        category: "Very Short Answer",
        answer: "(a) y² = cos x + y. 2y dy/dx = -sin x + dy/dx. (2y - 1) dy/dx = -sin x. dy/dx = sin x / (1 - 2y).\n(b) f(x) = x³ for x≥0, -x³ for x<0. f'(x) = 3x² for x≥0, -3x² for x<0. At x=0, LHD = RHD = 0. Differentiable everywhere."
      },
      {
        id: "m2024-s2-25",
        number: 25,
        text: "Find the absolute maximum and minimum values of the function f(x) = 12x^(4/3) - 6x^(1/3), x ∈ [0, 1].",
        marks: 2,
        category: "Very Short Answer",
        answer: "f'(x) = 16x^(1/3) - 2x^(-2/3). f'(x) = 0 => 16x^(1/3) = 2/x^(2/3) => 8x = 1 => x = 1/8.\nf(0) = 0. f(1) = 6. f(1/8) = 12(1/16) - 6(1/2) = 3/4 - 3 = -2.25.\nMax = 6, Min = -2.25."
      },
      {
        id: "m2024-s2-26",
        number: 26,
        text: "(a) Find: ∫ x² / ((x² + 4)(x² + 9)) dx\nOR\n(b) Evaluate: ∫₁³ (|x - 1| + |x - 2| + |x - 3|) dx",
        marks: 3,
        category: "Short Answer",
        answer: "(a) Partial fractions with t = x². t/((t+4)(t+9)) = A/(t+4) + B/(t+9). A = -4/5, B = 9/5.\nIntegral = -4/5 ∫ dx/(x²+4) + 9/5 ∫ dx/(x²+9) = -2/5 tan⁻¹(x/2) + 3/5 tan⁻¹(x/3) + C.\n(b) Split integrals based on modulus definitions. ∫₁³ (x-1) dx + [∫₁² -(x-2) dx + ∫₂³ (x-2) dx] + ∫₁³ -(x-3) dx. Evaluate each part."
      },
      {
        id: "m2024-s2-27",
        number: 27,
        text: "Find the general solution of the differential equation dy/dx = (x² + y²) / (2xy).",
        marks: 3,
        category: "Short Answer",
        answer: "Homogeneous equation. Put y = vx. v + x dv/dx = (1+v²)/(2v). x dv/dx = (1-v²)/(2v). ∫ 2v/(1-v²) dv = ∫ dx/x. -ln|1-v²| = ln|x| + C. x(1-y²/x²) = C => x² - y² = Cx."
      },
      {
        id: "m2024-s2-28",
        number: 28,
        text: "Solve the following linear programming problem graphically: Maximise z = 5x + 4y subject to constraints: x + 2y ≥ 4, 3x + y ≤ 6, x + y ≤ 4, x, y ≥ 0.",
        marks: 3,
        category: "Short Answer",
        answer: "Plot lines. Feasible region vertices. Evaluate z at vertices. Find max."
      },
      {
        id: "m2024-s2-29",
        number: 29,
        text: "E and F are two independent events such that P(E') = 0.6 and P(E ∪ F) = 0.6. Find P(F) and P(E' ∪ F').",
        marks: 3,
        category: "Short Answer",
        answer: "P(E) = 1 - 0.6 = 0.4. P(E ∪ F) = P(E) + P(F) - P(E)P(F) (since independent). 0.6 = 0.4 + P(F)(1 - 0.4). 0.2 = 0.6 P(F) => P(F) = 1/3.\nP(E' ∪ F') = P((E ∩ F)') = 1 - P(E ∩ F) = 1 - P(E)P(F) = 1 - (0.4)(1/3) = 1 - 2/15 = 13/15."
      },
      {
        id: "m2024-s2-30",
        number: 30,
        text: "(a) A relation R on set A = {1, 2, 3, 4, 5} is defined as R = {(x, y) : |x² - y²| < 8}. Check whether the relation R is reflexive, symmetric and transitive.\nOR\n(b) A function f is defined from R → R as f(x) = ax + b, such that f(1) = 1 and f(2) = 3. Find function f(x). Hence, check whether function f(x) is one-one and onto or not.",
        marks: 3,
        category: "Short Answer",
        answer: "(a) Reflexive: |x²-x²|=0<8 (Yes). Symmetric: |x²-y²|=|y²-x²| (Yes). Transitive: Check pairs. (1,2)∈R (|1-4|=3<8), (2,3)∈R (|4-9|=5<8). Is (1,3)∈R? |1-9|=8 (Not < 8). Not transitive.\n(b) a+b=1, 2a+b=3 => a=2, b=-1. f(x) = 2x - 1. Linear function is one-one and onto."
      },
      {
        id: "m2024-s2-31",
        number: 31,
        text: "(a) If √(1 - x²) + √(1 - y²) = a(x - y), prove that dy/dx = √((1 - y²) / (1 - x²)).\nOR\n(b) If y = (tan x)ˣ, then find dy/dx.",
        marks: 3,
        category: "Short Answer",
        answer: "(a) Put x = sin A, y = sin B. cos A + cos B = a(sin A - sin B). Use formulas. A - B = 2 cot⁻¹ a. sin⁻¹ x - sin⁻¹ y = C. Differentiate.\n(b) ln y = x ln(tan x). (1/y) dy/dx = ln(tan x) + x(sec²x/tan x). dy/dx = (tan x)ˣ [ln(tan x) + 2x cosec 2x]."
      },
      {
        id: "m2024-s2-32",
        number: 32,
        text: "(a) Evaluate: ∫₀^(π/2) eˣ ((1 + sin x) / (1 + cos x)) dx\nOR\n(b) Find: ∫_(π/6)^(π/3) (sin x + cos x) / √(sin 2x) dx",
        marks: 5,
        category: "Long Answer",
        answer: "(a) ∫ eˣ (sec²(x/2)/2 + tan(x/2)) dx = [eˣ tan(x/2)]₀^(π/2) = e^(π/2) - 0 = e^(π/2).\n(b) Put sin x - cos x = t. (cos x + sin x) dx = dt. Limits change. ∫ dt / √(1 - t²). [sin⁻¹ t]."
      },
      {
        id: "m2024-s2-33",
        number: 33,
        text: "Using integration, find the area of the ellipse x²/16 + y²/4 = 1, included between the lines x = -2 and x = 2.",
        marks: 5,
        category: "Long Answer",
        answer: "Area = 2 ∫₋₂² (2/4) √(16-x²) dx = ∫₋₂² √(4²-x²) dx. Use formula x/2 √(a²-x²) + a²/2 sin⁻¹(x/a)."
      },
      {
        id: "m2024-s2-34",
        number: 34,
        text: "Equations of sides of a parallelogram ABCD are as follows: AB: (x+1)/1 = (y-2)/-2 = (z-1)/2; BC: (x-1)/3 = (y+2)/-5 = (z-5)/3; CD: (x-4)/1 = (y+7)/-2 = (z-8)/2; DA: (x-2)/3 = (y+3)/-5 = (z-4)/3. Find the equation of diagonal BD.",
        marks: 5,
        category: "Long Answer",
        answer: "Find intersection of AB and BC for B. Find intersection of CD and DA for D. Then eq of BD."
      },
      {
        id: "m2024-s2-35",
        number: 35,
        text: "(a) If A = [[1, -2, 0], [2, -1, -1], [0, -2, 1]], find A⁻¹ and use it to solve the following system of equations: x - 2y = 10, 2x - y - z = 8, -2y + z = 7.\nOR\n(b) If A = [[3, 1, 1], [1, 2, x], [-1, a, 2]] and A⁻¹ = [[1, -1, 1], [-8, 7, -5], [b, y, 3]], find the value of (a + x) - (b + y).",
        marks: 5,
        category: "Long Answer",
        answer: "(a) Find det(A), adj(A). A⁻¹ = adj(A)/|A|. X = A⁻¹B.\n(b) AA⁻¹ = I. Multiply matrices and equate to identity matrix to find unknowns."
      },
      {
        id: "m2024-s2-36",
        number: 36,
        text: "Case Study - 1: Air turbulence. Probabilities: Severe (1/3), Moderate (1/3), Light (1/3). P(Late|Severe)=0.55, P(Late|Moderate)=0.37, P(Late|Light)=0.17. (i) Find probability that an airplane reached its destination late. (ii) If the airplane reached its destination late, find the probability that it was due to moderate turbulence.",
        marks: 4,
        category: "Competency Based",
        answer: "(i) P(L) = (1/3)(0.55 + 0.37 + 0.17) = (1/3)(1.09) = 0.3633.\n(ii) P(M|L) = P(L|M)P(M) / P(L) = (0.37 * 1/3) / (1.09/3) = 0.37 / 1.09 = 37/109."
      },
      {
        id: "m2024-s2-37",
        number: 37,
        text: "Case Study - 2: Inverse Trigonometric Functions. (i) If A is the interval other than principal value branch, give an example of one such interval. (ii) If sin⁻¹(x) is defined from [-1, 1] to its principal value branch, find the value of sin⁻¹(1/2) - sin⁻¹(1). (iii) (a) Draw the graph of sin⁻¹x from [-1, 1] to its principal value branch. OR (b) Find the domain and range of f(x) = 2 sin⁻¹(1 - x).",
        marks: 4,
        category: "Competency Based",
        answer: "(i) [π/2, 3π/2]. (ii) π/6 - π/2 = -π/3. (iii)(b) Domain: -1 ≤ 1-x ≤ 1 => 0 ≤ x ≤ 2. Range: [-π, π]."
      },
      {
        id: "m2024-s2-38",
        number: 38,
        text: "Case Study - 3: Traffic Police OSVD. Camera height 5m. Car speed 20 m/s away from pole. (i) Express θ in terms of height of the camera installed on the pole and x. (ii) Find dθ/dx. (iii) (a) Find the rate of change of angle of elevation with respect to time at an instant when the car is 50 m away from the pole. OR (b) If the rate of change of angle of elevation with respect to time of another car at a distance of 50 m from the base of the pole is 3/101 rad/s, then find the speed of the car.",
        marks: 4,
        category: "Competency Based",
        answer: "(i) tan θ = 5/x => θ = tan⁻¹(5/x). (ii) dθ/dx = (1/(1+(5/x)²)) * (-5/x²) = -5/(x²+25). (iii)(a) dθ/dt = (dθ/dx)(dx/dt) = (-5/(2500+25)) * 20 = -100/2525 = -4/101 rad/s."
      }
    ]
  },
];

export const SUBJECTS = {
  '10': ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi'],
  '12': ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Computer Science', 'Accountancy', 'Business Studies', 'Economics']
};

export const YEARS = Array.from({ length: 11 }, (_, i) => 2025 - i);
