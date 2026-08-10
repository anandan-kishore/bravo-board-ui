import React from 'react';
import classes from './SkillTable.module.css';
import { useEffect } from 'react';

const SkillTable = ({
  skillList,
  ratingList,
  selectedRatingList,
  onRatingChange,
}) => {
  useEffect(() => {}, [selectedRatingList]);

  const getSelectedRating = (skill) => {
    console.log('======Skill===========' + skill);

    console.log('Skill', skill);

    if (selectedRatingList != null) {
      console.log('selectedRatingList:' + JSON.stringify(selectedRatingList));
      // console.log(
      //   'test:' +
      //     JSON.stringify(
      //       selectedRatingList.find(
      //         (selectedRating) => selectedRating.name === skill,
      //       ),
      //     ),
      // );

      const selectedRating = selectedRatingList.find(
        (selectedRating) => selectedRating.name === skill,
      );

      // const test = selectedRating != null ? selectedRating.grade : 'NT';

      // console.log('test not null', test);

      return selectedRating != null ? selectedRating.grade : 'NT';
    } else {
      console.log('empty');
      return '';
    }
  };

  const ratingListOptions = ratingList.map((rating, index) => (
    <option key={index} value={rating}>
      {rating}
    </option>
  ));

  const handleChange = (index, event, skillName) => {
    // const newList = [...selectedRatingList];
    // newList[index] = {
    //   ...newList[index],
    //   rating: event.target.value,
    // };
    onRatingChange(skillName, event.target.value, skillList);
  };
  const skillListRows = skillList.map((skill, index) => (
    <React.Fragment key={index}>
      <label htmlFor="">{skill.name}</label>
      <select
        value={getSelectedRating(skill.name)}
        onChange={(e) => handleChange(index, e, skill.name)}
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
