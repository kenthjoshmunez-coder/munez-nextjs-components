import styles from './SkillsList.module.css';

const SkillsList = () => {
  const skills = ['CODM Player', 'ESPORTS', 'Next.js'];

  return (
    <div className={styles.container}>
      <h1>Skills</h1>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
};

export default SkillsList;
