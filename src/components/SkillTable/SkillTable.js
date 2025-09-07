import React from 'react';
import classes from './SkillTable.module.css';
import { useEffect } from 'react';

const SkillTable = ({ skillList, ratingList, selectedRatingList }) => {
  useEffect(() => {}, [selectedRatingList]);

  const getSelectedRating = (skill) => {
    if (selectedRatingList != null) {
      const selectedRating = selectedRatingList.find(
        (selectedRating) => selectedRating.skill === skill
      );
      return selectedRating != null ? selectedRating.rating : '';
    } else {
      return '';
    }
  };

  const ratingListOptions = ratingList.map((rating, index) => (
    <option key={index} value={rating}>
      {rating}
    </option>
  ));

  const handleChange = (index, event) => {};
  const skillListRows = skillList.map((skill, index) => (
    <React.Fragment key={index}>
      <label htmlFor="">{skill.skill}</label>
      <select
        value={getSelectedRating(skill.skill)}
        onChange={(e) => handleChange(index, e)}
        name="rating"
        id="rating"
      >
        {ratingListOptions}
      </select>
    </React.Fragment>
  ));

  return <div className={classes.inputGrid}>{skillListRows}</div>;
};

export default SkillTable;
