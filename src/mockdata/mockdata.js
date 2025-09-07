export function getRegisteredUsers() {
  const mockUsers = [
    {
      id: 1,
      email: '1krishnasssssssssssssssssssssssssss@example.com',
      curriculum: 'Swimming',
      status: 'approved',
    },
    { id: 2, email: 'manoj@example.com', curriculum: 'Dance' },
    { id: 3, email: 'kiran@example.com', curriculum: 'Art' },
  ];
  return mockUsers;
}

export const MOCK_STUDENTS = [
  { id: '1', name: 'Aarav Sharma', grade: 1, section: 'A' },
  { id: '2', name: 'Abhishek Zen', grade: 1, section: 'A' },
  { id: '3', name: 'Abhay', grade: 1, section: 'A' },
  { id: '4', name: 'Kishore Kumar', grade: 1, section: 'A' },
  { id: '5', name: 'Sarnitha', grade: 1, section: 'A' },
  { id: '6', name: 'Ishana', grade: 1, section: 'A' },
  { id: '1001', name: 'Ishana', grade: 1, section: 'A' },
  { id: '7', name: 'Ishita Reddy', grade: 1, section: 'B' },
  { id: '8', name: 'Ishanvi', grade: 1, section: 'B' },
  { id: '9', name: 'Rohan Verma', grade: 1, section: 'C' },

  { id: '10', name: 'Meera Nair', grade: 2, section: 'A' },
  { id: '11', name: 'Arjun Patel', grade: 2, section: 'B' },

  { id: '12', name: 'Kavya Singh', grade: 3, section: 'A' },
  { id: '13', name: 'Devansh Gupta', grade: 3, section: 'B' },
  { id: '14', name: 'Priya Iyer', grade: 3, section: 'C' },
  { id: '15', name: 'Aditya Choudhary', grade: 3, section: 'D' },

  { id: '16', name: 'Saanvi Mishra', grade: 4, section: 'A' },
  { id: '17', name: 'Kabir Menon', grade: 4, section: 'B' },
  { id: '18', name: 'Reyansh Desai', grade: 4, section: 'C' },
];

export const MOCK_TERM_DETAILS = [
  {
    term: 'Term 1',
    curriculum: 'Swimming',
    idSkillList: [
      {
        id: '1',
        skillList: [
          { skill: 'Bubbling', rating: 'NT' },
          { skill: 'Backstroke', rating: 'B' },
        ],
      },
      {
        id: '12',
        skillList: [
          { skill: 'Entries And Exit', rating: 'A+' },
          { skill: 'Freestyle', rating: 'C' },
          { skill: 'Butterflystroke', rating: 'D' },
        ],
      },
    ],
  },
];
