
import styles from './App.module.css'
import "bootstrap/dist/css/bootstrap.min.css";
import Card from "./components/Card.jsx";

function App() {
  const product=[["Logitech MX Master","Apple Pencil (2nd Gen)","Zebronics Zeb-transformer","Petronics Toad 23"],["8,000 DPI","intutive surface","designed for ipad Pro","wireless"],["5 Programmable buttons","designed for ipad pro","intutive surface","optical orientation"],["12495","11,900","1,599","599"],["8,999","9,199","899","278"]];
  return (
    <center>
      <h2 className={styles.heading}>BlockBuster Deals | Shop Now</h2>
      <div className={styles.container}>
        <Card product={product} idx={0}/>
        <Card product={product} idx={1}/>
        <Card product={product} idx={2}/>
        <Card product={product} idx={3}/>
      </div>
    </center>
  )
}

export default App
