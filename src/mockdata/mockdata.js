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
  { id: '1', name: 'Aarav Sharma', grade: 'Grade I', section: 'A' },
  { id: '2', name: 'Abhishek Zen', grade: 'Grade I', section: 'A' },
  {
    id: '3',
    name: 'Abhay',
    grade: 'Grade I',
    section: 'A',
    term1: {
      term: 1,
      curriculumList: [
        {
          curriculum: 'Swimming',
          strength: 'Good speed',
          areaOfImprovement: 'To improve technique',
          skillList: [
            {
              skill: 'Water Confidence',
              skillType: 'Basic Skills',
              rating: 'Good',
            },
            {
              skill: 'Breathing',
              skillType: 'Basic Skills',
              rating: 'Developing',
            },
            {
              skill: 'Kickboard Kicking',
              skillType: 'Basic Skills',
              rating: 'NT',
            },
            {
              skill: 'Gliding',
              skillType: 'Intermediate Skills',
              rating: 'NT',
            },
            {
              skill: 'Freestyle Kick',
              skillType: 'Intermediate Skills',
              rating: 'NT',
            },
            {
              skill: '10m Freestyle',
              skillType: 'Intermediate Skills',
              rating: 'NT',
            },
            {
              skill: 'Freestyle',
              skillType: 'Advanced Skills',
              rating: 'NT',
            },
            {
              skill: 'Backstroke',
              skillType: 'Advanced Skills',
              rating: 'NT',
            },
            {
              skill: 'Breaststroke',
              skillType: 'Advanced Skills',
              rating: 'NT',
            },
            {
              skill: 'Butterfly',
              skillType: 'Advanced Skills',
              rating: 'NT',
            },
          ],
        },
      ],
    },
  },
  { id: '4', name: 'Kishore Kumar', grade: 'Grade I', section: 'A' },
  { id: '5', name: 'Sarnitha', grade: 'Grade I', section: 'A' },
  { id: '6', name: 'Ishana', grade: 'Grade I', section: 'A' },
  { id: '1001', name: 'Ishana', grade: 'Grade I', section: 'A' },
  { id: '7', name: 'Ishita Reddy', grade: 'Grade I', section: 'B' },
  { id: '8', name: 'Ishanvi', grade: 'Grade I', section: 'B' },
  { id: '9', name: 'Rohan Verma', grade: 'Grade I', section: 'C' },

  { id: '10', name: 'Meera Nair', grade: 'Grade II', section: 'A' },
  { id: '11', name: 'Arjun Patel', grade: 'Grade II', section: 'B' },

  { id: '12', name: 'Kavya Singh', grade: 'Grade III', section: 'A' },
  { id: '13', name: 'Devansh Gupta', grade: 'Grade III', section: 'B' },
  { id: '14', name: 'Priya Iyer', grade: 'Grade III', section: 'C' },
  { id: '15', name: 'Aditya Choudhary', grade: 'Grade III', section: 'D' },

  { id: '16', name: 'Saanvi Mishra', grade: 'Grade IV', section: 'A' },
  { id: '17', name: 'Kabir Menon', grade: 'Grade IV', section: 'B' },
  { id: '18', name: 'Reyansh Desai', grade: 'Grade IV', section: 'C' },
];

export const MOCK_TERM_DETAILS = [
  {
    term: 1,
    curriculumList: [
      {
        curriculum: 'Swimming',
        id: '1',
        skillList: [
          { skill: 'Water Confidence', rating: 'Good' },
          { skill: 'Backstroke', rating: 'NT' },
        ],
      },
      {
        curriculum: 'Swimming',
        id: '7',
        skillList: [
          { skill: 'Water Confidence', rating: 'Good' },
          { skill: 'Backstroke', rating: 'NT' },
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
