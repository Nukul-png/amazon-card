import styles from "./Card.module.css";

const Card=({product,idx})=>{
  return (
    <div className={styles.card}>
      <h3>{product[0][idx]}</h3>
      <p>{product[1][idx]}</p>
      <p>{product[2][idx]}</p>
      <p className={styles.price}><span className={styles.first}>{product[3][idx]}</span> 
       <span>{product[4][idx]}</span>
       &emsp;&emsp;
       </p>
    </div>
  )
}

export default Card;