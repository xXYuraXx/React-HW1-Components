import Header from './components/Header';
import Author from './components/Author';
import Article from './components/Article';

let article_author = 'Максим Васильченко'
let article_title = "Що таке хардкод: як писати чистий код і уникати помилок ";
let article_text = `Хардкод що це та чому це важливо знати? Це одна з найпоширеніших помилок початківців-розробників, яка робить код негнучким, складним у підтримці й схильним до збоїв. Що таке хардкод у практичному сенсі? Це коли ти фіксуєш значення напряму в коді замість того, щоб виносити їх у конфігураційні файли, константи чи передавати як параметри.
Використовуй константи, конфігураційні файли, параметри функцій і змінні середовища, щоб твій код був чистим, зрозумілим і легко адаптувався до змін. Пам’ятай: розуміння того, що таке хардкодинг і як його уникнути – це базові знання, які відрізняють професіонала від любителя.`
let article_img_src = `https://web-dev-goit.s3.eu-north-1.amazonaws.com/app/uploads/2025/10/08132318/CHto-takoe-zhestkoe-kodyrovanye.png`


export default function App() {
  return (
    <div className="App">
      <div className="App-header">
        <Header />
        <Author author={article_author} />
        <Article title={article_title} text={article_text} img_src={article_img_src} />
      </div>
    </div>
  );
}
