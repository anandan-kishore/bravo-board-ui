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

const Home = () => {
  const { user, updateUser } = useContext(BravoContext);

  console.log('from context', user);

  const onSelectGradeHandler = (event) => {
    const selectedGrade = event.target.value;

    const sectionList = getSectionListFromGrade(selectedGrade, MOCK_STUDENTS);

    setSectionList(sectionList);
    setNameList(getNameList(selectedGrade, sectionList[0], MOCK_STUDENTS));
    setFilteredStudentList(
      getFilteredStudentList(selectedGrade, sectionList[0], MOCK_STUDENTS)
    );
    setSelectedSection(sectionList[0]);
    setEnteredName('');
    setEnteredStudent(null);
    setSelectedGrade(selectedGrade);
    setSelectedRatingList(
      getRatingsByGradeAndSection(
        selectedTerm,
        MOCK_TERM_DETAILS,
        enteredStudent
      )
    );
  };

  const getSectionListFromGrade = (grade, studentList) => {
    const sectionListForSelectedGrade = studentList
      .filter((student) => student.grade === parseInt(grade))
      .map((student) => student.section);

    const sectionListArray = [...new Set(sectionListForSelectedGrade)];
    return sectionListArray;
  };

  const onSearchBoxSelectedHandler = (enteredName, enteredStudent) => {
    setEnteredName(enteredName);
    setEnteredStudent(enteredStudent);
  };

  const termList = TERM_LIST.map((term) => (
    <option key={term} value={term}>
      {term}
    </option>
  ));

  const skillList = REPORT_CARD_SETUP_LIST.filter(
    (setup) => setup.curriculum === user.curriculum
  )[0].skills;

  const getNameList = (grade, section, studentList) => {
    return studentList
      .filter(
        (student) =>
          student.grade === parseInt(grade) && student.section === section
      )
      .map((student) => student.name);
  };

  const getFilteredStudentList = (grade, section, studentList) => {
    return studentList.filter(
      (student) =>
        student.grade === parseInt(grade) && student.section === section
    );
  };

  const getRatingsByGradeAndSection = (term, ratingList, studentState) => {
    const termRatings = ratingList.find((rating) => rating.term === term);

    const selectedRatingList = termRatings.idSkillList
      .filter((idSkill) => {
        if (studentState != null) {
          return idSkill.id === studentState.id;
        }
      })
      .map((rating) => rating.skillList);

    return selectedRatingList[0];
  };

  const onTermChangeHandler = (event) => {
    setSelectedTerm(event.target.value);
  };

  const onSectionChangeHandler = (event) => {
    setSelectedSection(event.target.value);
    setEnteredName('');
    setEnteredStudent(null);
    setNameList(getNameList(selectedGrade, event.target.value, MOCK_STUDENTS));
    setFilteredStudentList(
      getFilteredStudentList(selectedGrade, event.target.value, MOCK_STUDENTS)
    );
  };

  const uniqueGradeList = [...new Set(MOCK_STUDENTS.map((item) => item.grade))];
  const initialSectionList = getSectionListFromGrade(
    uniqueGradeList[0],
    MOCK_STUDENTS
  );

  const initialNameList = getNameList(
    uniqueGradeList[0],
    initialSectionList[0],
    MOCK_STUDENTS
  );

  const [sectionList, setSectionList] = useState(initialSectionList);
  const [gradeList, setGradeList] = useState(uniqueGradeList);
  const [selectedGrade, setSelectedGrade] = useState(uniqueGradeList[0]);
  const [selectedSection, setSelectedSection] = useState(initialSectionList[0]);
  const [selectedTerm, setSelectedTerm] = useState(TERM_LIST[0]);
  const [enteredName, setEnteredName] = useState('');
  const [nameList, setNameList] = useState(initialNameList);
  const [enteredStudent, setEnteredStudent] = useState(null);
  const [filteredStudentList, setFilteredStudentList] = useState(
    getFilteredStudentList(selectedGrade, selectedSection, MOCK_STUDENTS)
  );

  const [selectedRatingList, setSelectedRatingList] = useState(
    getRatingsByGradeAndSection(selectedTerm, MOCK_TERM_DETAILS, enteredStudent)
  );

  useEffect(() => {
    const ratings = getRatingsByGradeAndSection(
      selectedTerm,
      MOCK_TERM_DETAILS,
      enteredStudent
    );
    setSelectedRatingList(ratings);
  }, [selectedGrade, selectedSection, selectedTerm, enteredStudent]);

  const gradeListOptions = gradeList.map((grade) => (
    <option key={grade} value={grade}>
      {grade}
    </option>
  ));

  // const sectionList
  let sectionListOptions = '<option>---</option>';

  if (sectionList != null) {
    sectionListOptions = sectionList.map((section, index) => (
      <option key={index} value={section}>
        {section}
      </option>
    ));
  }

  return (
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
              initialValue={enteredName}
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
              selectedRatingList={selectedRatingList}
            />
          </div>
          <div className={classes.control}>
            <input
              className={classes.textInput}
              type="text"
              id="strength"
              name="strength"
              placeholder={STRENGTH}
            />
          </div>
          <div className={classes.control}>
            <input
              className={classes.textInput}
              type="text"
              id="improvement"
              name="improvement"
              placeholder={AREA_OF_IMPROVEMENT}
            />
          </div>
          <div className={classes.actions}>
            <button>Save</button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
