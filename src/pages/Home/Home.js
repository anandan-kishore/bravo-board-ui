import React from 'react';
import { useActionState, useState, useContext, useEffect } from 'react';
import classes from './Home.module.css';
import { isNotEmpty } from '../../utilities/validation';
import { MOCK_STUDENTS, MOCK_TERM_DETAILS } from '../../mockdata/mockdata';
import {
  REPORT_CARD_SETUP_LIST,
  TERM_LIST,
  RATING_LIST,
  STRENGTH,
  AREA_OF_IMPROVEMENT,
} from '../../globals/Constants';
import SearchBox from '../../components/SearchBox/SearchBox';
import SkillTable from '../../components/SkillTable/SkillTable';
import { BravoContext } from '../../storage/BravoContext';
import { getStudents } from '../../api/studentApi';

const Home = () => {
  const { user, updateUser } = useContext(BravoContext);
  let allStudents = null;

  const DEFAULT_GRADE_LIST = [
    'Grade I',
    'Grade II',
    'Grade III',
    'Grade IV',
    'Grade V',
    'Grade VI',
    'Grade VII',
    'Grade VIII',
    'Grade IX',
    'Grade X',
  ];

  const onSelectGradeHandler = (event) => {
    const selectedGrade = event.target.value;

    const sectionList = getSectionListFromGrade(selectedGrade, loadedStudents);

    setSectionList(sectionList);
    setNameList(getNameList(selectedGrade, sectionList[0], MOCK_STUDENTS));
    setFilteredStudentList(
      getFilteredStudentList(selectedGrade, sectionList[0], MOCK_STUDENTS),
    );
    setSelectedSection(sectionList[0]);
    setEnteredName('');
    setEnteredStudent(null);
    setSelectedGrade(selectedGrade);
  };

  const getSectionListFromGrade = (grade, studentList) => {
    const sectionListForSelectedGrade = studentList
      .filter((student) => student.grade === grade)
      .map((student) => student.section);

    const sectionListArray = [...new Set(sectionListForSelectedGrade)];
    return sectionListArray;
  };

  const onSearchBoxSelectedHandler = (enteredName, enteredStudent) => {
    setEnteredName(enteredName);

    console.log('enteredSTudent:' + JSON.stringify(enteredStudent));

    setEnteredStudent(enteredStudent);
    setSelected(true);
  };

  const termList = TERM_LIST.map((term, index) => (
    <option key={index + 1} value={index + 1}>
      {term}
    </option>
  ));

  const skillList = REPORT_CARD_SETUP_LIST.filter(
    (setup) => setup.curriculum === user.curriculum,
  )[0].skills;

  const getNameList = (grade, section, studentList) => {
    return studentList
      .filter(
        (student) => student.grade === grade && student.section === section,
      )
      .map((student) => student.name);
  };

  const getFilteredStudentList = (grade, section, studentList) => {
    return studentList.filter(
      (student) => student.grade === grade && student.section === section,
    );
  };

  const getRatingsByGradeAndSection = (
    selectedCurriculum,
    selectedSkillList,
  ) => {
    if (
      selectedCurriculum?.skillList &&
      selectedCurriculum.skillList.length > 0
    ) {
      return selectedCurriculum.skillList;
    }

    return selectedSkillList.map((skill) => ({
      ...skill,
      rating: 'NT',
    }));
  };

  const getSelectedCurriculumForStudent = (
    term,
    ratingList,
    studentState,
    curriculum,
  ) => {
    if (studentState != null) {
      console.log(
        'getSelectedCurriculumForStudent  term:: ' +
          term +
          '  curriculum: ' +
          JSON.stringify(curriculum),
      );
      const termRatings = term == 1 ? studentState.term1 : studentState.term2;

      console.log('here check :::: term == 1 ::' + (term == 1));
      console.log('studentState::' + JSON.stringify(studentState));
      console.log(
        '#######################termRatings:' + JSON.stringify(termRatings),
      );

      if (termRatings?.curriculumList != null) {
        const selectedCurriculum = termRatings.curriculumList.filter(
          (curriculumItem) => {
            return curriculumItem.curriculum === curriculum;
          },
        );

        return selectedCurriculum[0];
      } else return null;
    }
  };

  const onTermChangeHandler = (event) => {
    setEnteredStudent(null);

    // console.log('event.target.value :::::' + event.target.value);

    setSelectedTerm(event.target.value);
  };

  const onSectionChangeHandler = (event) => {
    setSelectedSection(event.target.value);
    setEnteredName('');
    setEnteredStudent(null);
    setNameList(getNameList(selectedGrade, event.target.value, MOCK_STUDENTS));
    setFilteredStudentList(
      getFilteredStudentList(selectedGrade, event.target.value, MOCK_STUDENTS),
    );
  };

  const uniqueGradeList = [...new Set(MOCK_STUDENTS.map((item) => item.grade))];

  const initialSectionList = getSectionListFromGrade(
    uniqueGradeList[0],
    MOCK_STUDENTS,
  );

  const initialNameList = getNameList(
    uniqueGradeList[0],
    initialSectionList[0],
    MOCK_STUDENTS,
  );

  const handleSave = () => {
    // if (selectedCurriculum == null) {
    //   console.log('Selected curriculum is null');
    // } else {
    //   console.log(
    //     'This is the selected curriculum :' +
    //       JSON.stringify(selectedCurriculum),
    //   );
    // }
    // Send to API
  };

  async function loadStudents() {
    const students = await getStudents();
    allStudents = students.data;

    setLoadedStudents(allStudents);

    const initialSectionList = getSectionListFromGrade(
      DEFAULT_GRADE_LIST[0],
      allStudents,
    );

    setSectionList(initialSectionList);
    setSelectedSection(initialSectionList[0]);
    setFilteredStudentList(
      getFilteredStudentList(
        selectedGrade,
        initialSectionList[0],
        MOCK_STUDENTS,
      ),
    );

    setLoading(false);

    return students;
  }

  const [sectionList, setSectionList] = useState(null);
  const [gradeList, setGradeList] = useState(DEFAULT_GRADE_LIST);
  const [selectedGrade, setSelectedGrade] = useState(DEFAULT_GRADE_LIST[0]);
  const [selectedSection, setSelectedSection] = useState(null);
  const [selectedTerm, setSelectedTerm] = useState(1);
  const [enteredName, setEnteredName] = useState('');
  const [nameList, setNameList] = useState(initialNameList);
  const [enteredStudent, setEnteredStudent] = useState(null);
  const [loadedStudents, setLoadedStudents] = useState(null);
  const [filteredStudentList, setFilteredStudentList] = useState(
    getFilteredStudentList(selectedGrade, selectedSection, MOCK_STUDENTS),
  );
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(false);

  const selectedCurriculumAndSkills = getSelectedCurriculumForStudent(
    selectedTerm,
    MOCK_TERM_DETAILS,
    enteredStudent,
    user.curriculum,
  );

  useEffect(() => {
    setLoading(true);
    loadStudents();
    console.log('All Students :' + JSON.stringify(allStudents));
  }, []);

  useEffect(() => {
    console.log('UseEffect::' + JSON.stringify(enteredStudent));
    console.log(
      'selectedCurriculumAndSkills::' +
        JSON.stringify(selectedCurriculumAndSkills),
    );
  }, [selectedGrade, selectedSection, selectedTerm, enteredStudent]);

  const handleStrength = (event) => {
    const previousCurriculum = getSelectedCurriculumForStudent(
      selectedTerm,
      MOCK_TERM_DETAILS,
      enteredStudent,
      user.curriculum,
    );
    const termKey = `term${selectedTerm}`;
    const updatedCurriculum = {
      ...previousCurriculum,
      strength: event.target.value,
    };

    setEnteredStudent((prev) => ({
      ...prev,
      [termKey]: {
        ...prev[termKey],
        curriculumList: prev[termKey].curriculumList.map((item) =>
          item.curriculum === updatedCurriculum.curriculum
            ? updatedCurriculum
            : item,
        ),
      },
    }));
  };

  const handleAreaOfImprovementChange = (event) => {
    const previousCurriculum = getSelectedCurriculumForStudent(
      selectedTerm,
      MOCK_TERM_DETAILS,
      enteredStudent,
      user.curriculum,
    );
    const termKey = `term${selectedTerm}`;
    const updatedCurriculum = {
      ...previousCurriculum,
      areaOfImprovement: event.target.value,
    };

    setEnteredStudent((prev) => ({
      ...prev,
      [termKey]: {
        ...prev[termKey],
        curriculumList: prev[termKey].curriculumList.map((item) =>
          item.curriculum === updatedCurriculum.curriculum
            ? updatedCurriculum
            : item,
        ),
      },
    }));
  };

  const handleRatingChange = (skillName, rating, skillList) => {
    console.log('skillName: ' + skillName + 'Rating ' + rating);

    const defaultSkillList = skillList.map((skill) => ({
      ...skill,
      rating: 'NT',
    }));

    setEnteredStudent((previousStudent) => {
      let found = false;

      const previousCurriculum = getSelectedCurriculumForStudent(
        selectedTerm,
        MOCK_TERM_DETAILS,
        previousStudent,
        user.curriculum,
      );

      console.log('previousCurriculum : ' + JSON.stringify(previousCurriculum));
      console.log('selectedTerm : ' + selectedTerm);

      const updatedSkillList = (
        previousCurriculum?.skillList ?? defaultSkillList
      ).map((item) => {
        if (item.skill === skillName) {
          found = true;
          return { ...item, rating };
        }
        return item;
      });

      console.log('previourCurriculum :' + previousCurriculum);
      console.log('previousStudent:' + JSON.stringify(previousStudent));

      const updatedCurriculum = {
        ...(previousCurriculum ?? { curriculum: user.curriculum }),
        skillList: found
          ? updatedSkillList
          : [...updatedSkillList, { skill: skillName, rating }],
      };

      console.log(
        'found::' +
          found +
          ' updatedSkillList::' +
          JSON.stringify(updatedSkillList),
      );

      const termKey = `term${selectedTerm}`;

      const existingTerm = previousStudent[termKey] ?? { term: selectedTerm };

      const existingCurriculumList = existingTerm.curriculumList ?? [];

      const curriculumExists = existingCurriculumList.some(
        (item) => item.curriculum === updatedCurriculum.curriculum,
      );

      const newCurriculumList = curriculumExists
        ? existingCurriculumList.map((item) =>
            item.curriculum === updatedCurriculum.curriculum
              ? updatedCurriculum
              : item,
          )
        : [...existingCurriculumList, updatedCurriculum];

      const test = {
        ...previousStudent,
        [termKey]: {
          ...existingTerm,
          curriculumList: newCurriculumList,
        },
      };

      console.log('test is printed here' + JSON.stringify(test));

      return {
        ...previousStudent,
        [termKey]: {
          ...existingTerm,
          curriculumList: newCurriculumList,
        },
      };
    });
  };

  const gradeListOptions = DEFAULT_GRADE_LIST.map((grade) => (
    <option key={grade} value={grade}>
      {grade}
    </option>
  ));

  let sectionListOptions = '<option>---</option>';

  if (sectionList != null) {
    sectionListOptions = sectionList.map((section, index) => (
      <option key={index} value={section}>
        {section}
      </option>
    ));
  }

  return (
    <>
      {loading && (
        <div className={classes.loadingOverlay}>
          <div className={classes.spinner}></div>
          <div className={classes.loadingText}>Loading...</div>
        </div>
      )}

      <div className={classes.container}>
        <div className={classes.home}>
          <section className={classes.auth}>
            <h1>Home</h1>
            <div className={classes.searchContainer}>
              <label htmlFor="grade">Grade</label>
              <select
                className={classes.selectControl}
                name="grade"
                id="grade"
                onChange={onSelectGradeHandler}
              >
                {gradeListOptions}
              </select>
              <label htmlFor="section">Section</label>
              <select
                className={classes.selectControl}
                name="section"
                id="section"
                value={selectedSection}
                onChange={onSectionChangeHandler}
              >
                {sectionListOptions}
              </select>
              <SearchBox
                placeHolder="Search by Name"
                nameList={nameList}
                onSearchBoxSelectedHandler={onSearchBoxSelectedHandler}
                initialValue={enteredStudent?.name ?? ''}
                filteredStudentList={filteredStudentList}
              />
            </div>
            <div className={classes.term}>
              <select
                className={classes.selectControl}
                name="term"
                id="term"
                value={selectedTerm}
                onChange={onTermChangeHandler}
              >
                {termList}
              </select>
            </div>

            <div className={classes.control}>
              <SkillTable
                skillList={skillList}
                ratingList={RATING_LIST}
                selectedRatingList={getRatingsByGradeAndSection(
                  selectedCurriculumAndSkills,
                  skillList,
                )}
                onRatingChange={handleRatingChange}
              />
            </div>
            <div className={classes.control}>
              <input
                className={classes.textInput}
                type="text"
                id="strength"
                name="strength"
                value={selectedCurriculumAndSkills?.strength ?? ''}
                placeholder={STRENGTH}
                onChange={handleStrength}
              />
            </div>
            <div className={classes.control}>
              <input
                className={classes.textInput}
                type="text"
                id="improvement"
                name="improvement"
                value={selectedCurriculumAndSkills?.areaOfImprovement ?? ''}
                placeholder={AREA_OF_IMPROVEMENT}
                onChange={handleAreaOfImprovementChange}
              />
            </div>
            <div className={classes.actions}>
              <button onClick={handleSave}>Save</button>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Home;
