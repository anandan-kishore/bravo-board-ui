import React from 'react';
import classes from './SearchBox.module.css';
import { useState, useEffect, useRef } from 'react';

const SearchBox = ({
  placeHolder,
  nameList,
  onSearchBoxSelectedHandler,
  initialValue,
  filteredStudentList,
}) => {
  //console.log('nameList', JSON.stringify(nameList));
  //console.log('filteredStudentList', JSON.stringify(filteredStudentList));
  //   const nameListOptions = nameList.map((name) => <li key={name}>{name}</li>);

  const [enteredValue, setEnteredValue] = useState(initialValue);
  const [isVisible, setVisible] = useState(false);
  const ulRef = useRef(null);

  useEffect(() => {
    setEnteredValue(initialValue);

    function handleClickOutside(event) {
      if (ulRef.current && !ulRef.current.contains(event.target)) {
        setVisible(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [initialValue]);

  let filteredStudentListByName = null;

  if (enteredValue != null && filteredStudentList != null) {
    filteredStudentListByName = filteredStudentList.filter((student) =>
      student.name.toLowerCase().startsWith(enteredValue.toLowerCase()),
    );

    if (
      filteredStudentListByName != null &&
      filteredStudentListByName.length > 0
    ) {
      if (filteredStudentListByName[0].name === enteredValue) {
        filteredStudentListByName = null;
      }
    }
  }

  const onSearchBoxChangeHandler = (event) => {
    setVisible(true);

    const selectedStudentList = filteredStudentList.filter(
      (student) =>
        student.name.toLowerCase() === event.target.value.toLowerCase(),
    );

    if (selectedStudentList != null && selectedStudentList.length > 0) {
      onSearchBoxSelectedHandler(
        selectedStudentList[0].name,
        selectedStudentList[0],
      );
    }
    setEnteredValue(event.target.value);
  };

  const onOptionSelectHandler = (name, id) => {
    setEnteredValue(name);
    const selectedStudentList = filteredStudentList.filter(
      (student) => student.id === id,
    );
    const selectedStudent =
      selectedStudentList != null && selectedStudentList.length > 0
        ? selectedStudentList[0]
        : null;
    onSearchBoxSelectedHandler(name, selectedStudent);
  };

  let nameListOptions = null;

  if (filteredStudentListByName != null) {
    nameListOptions = filteredStudentListByName.map((student, index) => (
      <li
        key={index}
        value={student.name}
        onClick={() => onOptionSelectHandler(student.name, student.id)}
      >
        {student.name}
      </li>
    ));
  }

  return (
    <div className={classes.textboxWrapper}>
      <input
        type="text"
        name="searchBox"
        value={enteredValue}
        placeholder={placeHolder}
        onChange={onSearchBoxChangeHandler}
      />
      {isVisible && <ul ref={ulRef}>{nameListOptions}</ul>}
    </div>
  );
};

export default SearchBox;
