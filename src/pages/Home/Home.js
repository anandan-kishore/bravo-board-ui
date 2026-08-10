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
import { getStudents, createStudent } from '../../api/studentApi';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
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
    setFilteredStudentList(
      getFilteredStudentList(selectedGrade, sectionList[0], loadedStudents),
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
    setEnteredStudent(enteredStudent);
    setSelected(true);

    console.log('EnteredStudent:' + JSON.stringify(enteredStudent));
  };

  const termList = TERM_LIST.map((term, index) => (
    <option key={index + 1} value={index + 1}>
      {term}
    </option>
  ));

  const skillList =
    user == null
      ? []
      : REPORT_CARD_SETUP_LIST.filter(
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
    if (studentList == null) return null;

    // const test = studentList.filter(
    //   (student) => student.grade === grade && student.section === section,
    // );

    // console.log('Filtered studentList: ' + JSON.stringify(test));

    return studentList.filter(
      (student) => student.grade === grade && student.section === section,
    );
  };

  const getRatingsByGradeAndSection = (
    selectedCurriculum,
    selectedSkillList,
  ) => {
    if (
      selectedCurriculum?.parameterList &&
      selectedCurriculum.parameterList.length > 0
    ) {
      return selectedCurriculum.parameterList;
    }

    return selectedSkillList.map((skill) => ({
      ...skill,
      grade: 'NT',
    }));
  };

  const getSelectedCurriculumForStudent = (term, studentState, curriculum) => {
    if (studentState != null) {
      const termRatings = term == 1 ? studentState.term1 : studentState.term2;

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

    setSelectedTerm(event.target.value);
  };

  const onSectionChangeHandler = (event) => {
    setSelectedSection(event.target.value);
    setEnteredName('');
    setEnteredStudent(null);
    setFilteredStudentList(
      getFilteredStudentList(selectedGrade, event.target.value, loadedStudents),
    );
  };

  const handleSave = async () => {
    console.log('EnteredStudent: ' + JSON.stringify(enteredStudent));
    const saveStudentResponse = await createStudent(enteredStudent);

    console.log('saveStudentResponse:' + JSON.stringify(saveStudentResponse));

    await loadStudents();
    console.log('EnteredStudent: ' + JSON.stringify(enteredStudent));
  };

  async function loadStudents() {
    console.log('load students================================');
    const students = await getStudents();
    allStudents = students.data;
    // console.log('students loaded::::' + JSON.stringify(allStudents));
    setLoadedStudents(allStudents);

    const initialSectionList = getSectionListFromGrade(
      DEFAULT_GRADE_LIST[0],
      allStudents,
    );

    setSectionList(initialSectionList);
    setSelectedSection(initialSectionList[0]);
    setFilteredStudentList(
      getFilteredStudentList(selectedGrade, initialSectionList[0], allStudents),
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
  const [enteredStudent, setEnteredStudent] = useState(null);
  const [loadedStudents, setLoadedStudents] = useState(null);
  const [filteredStudentList, setFilteredStudentList] = useState(
    getFilteredStudentList(selectedGrade, selectedSection, loadedStudents),
  );
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(false);

  const selectedCurriculumAndSkills = getSelectedCurriculumForStudent(
    selectedTerm,
    enteredStudent,
    user?.curriculum,
  );

  useEffect(() => {
    if (user == null) {
      navigate('/');
    } else {
      setLoading(true);
      loadStudents();
    }
  }, []);

  const handleStrength = (event) => {
    const previousCurriculum = getSelectedCurriculumForStudent(
      selectedTerm,
      enteredStudent,
      user.curriculum,
    );
    const termKey = `term${selectedTerm}`;

    const updatedCurriculum = {
      ...(previousCurriculum ?? { curriculum: user.curriculum }),
      strength: event.target.value,
    };

    setEnteredStudent((prev) => {
      const currentCurriculum = { curriculum: user.curriculum };

      const termKey = `term${selectedTerm}`;

      const existingTerm = prev[termKey] ?? { term: selectedTerm };

      const existingCurriculumList = existingTerm.curriculumList ?? [];

      const curriculumExists = existingCurriculumList.some(
        (item) => item.curriculum === user.curriculum,
      );

      const newCurriculumList = curriculumExists
        ? existingCurriculumList.map((item) =>
            item.curriculum === updatedCurriculum.curriculum
              ? updatedCurriculum
              : item,
          )
        : [...existingCurriculumList, updatedCurriculum];

      return {
        ...prev,
        [termKey]: {
          ...prev[termKey],
          curriculumList: newCurriculumList,
        },
      };
    });
  };

  const handleAreaOfImprovementChange = (event) => {
    const previousCurriculum = getSelectedCurriculumForStudent(
      selectedTerm,
      enteredStudent,
      user.curriculum,
    );
    const termKey = `term${selectedTerm}`;

    const updatedCurriculum = {
      ...(previousCurriculum ?? { curriculum: user.curriculum }),
      areaOfImprovement: event.target.value,
    };

    setEnteredStudent((prev) => {
      const currentCurriculum = { curriculum: user.curriculum };

      const termKey = `term${selectedTerm}`;

      const existingTerm = prev[termKey] ?? { term: selectedTerm };

      const existingCurriculumList = existingTerm.curriculumList ?? [];

      const curriculumExists = existingCurriculumList.some(
        (item) => item.curriculum === user.curriculum,
      );

      const newCurriculumList = curriculumExists
        ? existingCurriculumList.map((item) =>
            item.curriculum === updatedCurriculum.curriculum
              ? updatedCurriculum
              : item,
          )
        : [...existingCurriculumList, updatedCurriculum];

      return {
        ...prev,
        [termKey]: {
          ...prev[termKey],
          curriculumList: newCurriculumList,
        },
      };
    });
  };

  const handleRatingChange = (skillName, rating, skillList) => {
    const defaultSkillList = skillList.map((skill) => ({
      ...skill,
      grade: 'NT',
    }));

    console.log('rating:::' + JSON.stringify(rating));
    setEnteredStudent((previousStudent) => {
      let found = false;

      const previousCurriculum = getSelectedCurriculumForStudent(
        selectedTerm,
        previousStudent,
        user.curriculum,
      );

      const updatedSkillList = (
        previousCurriculum?.parameterList ?? defaultSkillList
      ).map((item) => {
        if (item.name === skillName) {
          found = true;
          return { ...item, grade: rating };
        }
        return item;
      });

      const updatedCurriculum = {
        ...(previousCurriculum ?? { curriculum: user.curriculum }),
        parameterList: found
          ? updatedSkillList
          : [...updatedSkillList, { name: skillName, grade: rating }],
      };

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

            {/* <!-- added --> */}
            <div className={classes.contentContainer}>
              {enteredStudent == null && (
                <div className={classes.searchOverlay}>
                  <div className={classes.overlayText}>
                    Please enter a student name to continue.
                  </div>
                </div>
              )}

              <div
                className={`${classes.content} ${
                  enteredStudent == null ? classes.blurred : ''
                }`}
              >
                {/* <!-- added --> */}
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
                {/* <!-- added --> */}
              </div>
            </div>
            {/* <!-- added --> */}
          </section>
        </div>
      </div>
    </>
  );
};

export default Home;
