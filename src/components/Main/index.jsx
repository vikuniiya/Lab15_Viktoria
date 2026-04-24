import { Routes, Route } from 'react-router-dom'
import './style.css'
function News(){
    return(
        <p><h1>News</h1></p>
    )
}
function About(){
    return(
        <h1>Южный Федеральный университет</h1>
    )
}
function Contact(){
    return(
        <h2>8 (918) 800 - 14 - 88</h2>
    )
}
export function Main(){
    return (
    <div class='main'>
        <div class = 'main_container'>
            <section class ='flex-center'><img src = 'https://i.pinimg.com/736x/a0/19/e3/a019e36ae311ad6a6f86009cb1711936.jpg' width={200}></img></section>
            <article class = 'flex-center'>
                <Routes>
                    <Route path='/news' element ={<News />} />
                    <Route path='/about' element ={<About />} />
                    <Route path='/contact' element ={<Contact />} />
                    <Route path='*' element ={<h3>404</h3>} />
                </Routes>
            </article>
            <aside class = 'flex-center'><h2>Kristina Chubarova</h2></aside>
        </div>
    </div>
    )
}
export default Main