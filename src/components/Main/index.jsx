import { Routes, Route } from 'react-router-dom'
import './style.css'
function News(){
    return(
        <p><h1>News</h1></p>
    )
}
function About(){
    return(
        <h1>Southern Federal University</h1>
    )
}
function Contact(){
    return(
        <h2>8 (918) 900 - 18 - 18</h2>
    )
}
export function Main(){
    return (
    <div class='main'>
        <div class = 'main_container'>
            <section class ='flex-center'><img src = 'https://i.pinimg.com/736x/47/16/c7/4716c79d00fc7b6650b89b2af9b741fa.jpg' width={200}></img></section>
            <article class = 'flex-center'>
                <Routes>
                    <Route path='/news' element ={<News />} />
                    <Route path='/about' element ={<About />} />
                    <Route path='/contact' element ={<Contact />} />
                    <Route path='*' element ={<h3>404</h3>} />
                </Routes>
            </article>
            <aside class = 'flex-center'><h2>Viktoria Sazhina</h2></aside>
        </div>
    </div>
    )
}
export default Main