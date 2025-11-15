import './NavBar.css'
import Nav from './Nav'
import Logo from './Logo'
import Btn from '../Btn'
export default function NavBar(){
    return(
        <div className="containers">
            <Logo/>
            <Nav/>
            <Btn  Color={' #4e8cff'}>
                contact us
            </Btn>
        </div>
    )
}