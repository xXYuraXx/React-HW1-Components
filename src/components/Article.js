export default function Article({title, text, img_src})
{
    return (
        <div className="Article block">
            <h2>{title}</h2>
            <p>{text}</p>
            <img src={img_src}/>
        </div>
    );
}