import { Link } from "react-router-dom";
import style from "./notFound.module.css";

function NotFound() {
  return (
    <main className={style.wrapper}>
      <div className={style.content}>
        <h1 className={style.code}>404</h1>
        <p className={style.text}>The page you are looking for does not exist.</p>

        <Link to="/" className={style.button}>
          GO HOME
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
