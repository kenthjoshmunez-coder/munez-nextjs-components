import styles from './ProfileCard.module.css';

const ProfileCard = () => {
  return (
    <div className={styles.card}>
      <img src="https://picsum.photos/id/30/367/267" alt="Profile" className={styles.image} />
      <h3>Kenth Josh Munez</h3>
      <p>Age: 19</p>
      <p>Tenz from Sandawa:HCDC Star player</p>
    </div>
  );
};

export default ProfileCard;
