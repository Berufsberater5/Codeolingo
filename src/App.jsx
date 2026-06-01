import Header from './Header';
import Footer from "./Footer.jsx";
import Card from "./Card.jsx";
import Button from "./Button.jsx";

import pictureAura from './assets/Aura.jpg';
let picture2 = 'https://picsum.photos/id/237/200/300';

function App() {
    return  (
        < >
            <Header />
            <Card picture={pictureAura} name="Dennis" text="Das ist ein Beispiel"/>
            <Card picture={picture2} name="Hund" text="Das ist ein Hund"/>
            <Card />
            <Button />
            <Footer />
        < />
    );
}

export default App
