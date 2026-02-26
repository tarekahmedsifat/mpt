export interface ScholarshipLevel {
  code: string;
  studyLevel: string;
  scholarshipMC: number;
  coordinatorHonorium: number;
  trustFund: number;
  totalMP: number;
  deductionPerSession: number;
  receivedByMC: number;
}

export const SCHOLARSHIP_DATA: ScholarshipLevel[] = [
  {
    code: "L_1",
    studyLevel: "Class VI-VIII / Equivalent",
    scholarshipMC: 6600,
    coordinatorHonorium: 300,
    trustFund: 300,
    totalMP: 7200,
    deductionPerSession: 1200.00,
    receivedByMC: 1100,
  },
  {
    code: "L_2",
    studyLevel: "Class IX-X / Equivalent",
    scholarshipMC: 8400,
    coordinatorHonorium: 300,
    trustFund: 500,
    totalMP: 9200,
    deductionPerSession: 1533.33,
    receivedByMC: 1400,
  },
  {
    code: "L_3",
    studyLevel: "Class XI-XII / Uni Admission",
    scholarshipMC: 10800,
    coordinatorHonorium: 300,
    trustFund: 700,
    totalMP: 11800,
    deductionPerSession: 1966.67,
    receivedByMC: 1800,
  },
  {
    code: "L_4",
    studyLevel: "Hon.s in National University / Polytechnic / Nursing",
    scholarshipMC: 12000,
    coordinatorHonorium: 300,
    trustFund: 700,
    totalMP: 13000,
    deductionPerSession: 2166.67,
    receivedByMC: 2000,
  },
  {
    code: "L_5",
    studyLevel: "Hon.s in Public University / Engineering",
    scholarshipMC: 20400,
    coordinatorHonorium: 300,
    trustFund: 900,
    totalMP: 21600,
    deductionPerSession: 3600.00,
    receivedByMC: 3400,
  },
  {
    code: "L_6",
    studyLevel: "Medical",
    scholarshipMC: 25200,
    coordinatorHonorium: 300,
    trustFund: 900,
    totalMP: 26400,
    deductionPerSession: 4400.00,
    receivedByMC: 4200,
  },
];

export const NOTES = [
  "MC-Moral Child, MP-Moral Parent, CG-Campus Guardian",
  "Scholarship is given to MC at every Session (Two Months); ie, the total amount is divided by 6.",
  "Moral Parents are requested to deposit the total amount of one year in one or two installments",
  "The above mentioned amount is the minimum amount, MP may provide more to his/her MC",
  "Trust fund is used for Office management, Salary of Acc offrs, Website, Software, Extra support to MC, Meeting/Program, Defaulter MP, Management of other Projects etc.",
  "For L_5 & L_6, Tk 200/session will be deducted for Welfare Fund (Course fee, Volunteer Activities etc)",
];
