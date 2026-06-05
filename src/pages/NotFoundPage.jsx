import { useNavigate } from 'react-router-dom'

import style from './NotFoundPage.module.css'

function NotFoundPage() {
    const navigate = useNavigate();
  return (
      <div className={style.notFoundPage}>
          <h1>404 - Not Found</h1>
          <p>The page you are looking for does not exist.</p>
          <button className={style.notFoundPageButton} onClick={() => navigate('/')} >Zurück zur Startseite</button>
      </div>
  );
}
export default NotFoundPage;