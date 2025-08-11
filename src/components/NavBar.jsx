import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function NavigationBar () {
    return (
        <Navbar bg='dark' variant='dark' expand='lg' sticky='top' >
            <Container>
                <Navbar.Brand as={Link} to="/" >Pokedex</Navbar.Brand>
                <Navbar.Toggle aria-controls='basic-navbar-nav' ></Navbar.Toggle>
                <Navbar.Collapse id='basic-navbar-nav' />
                <Nav>
                    <Nav.Link as={Link} to="/" >Home</Nav.Link>
                    <Nav.Link as={Link} to="/Favorites" >favorites</Nav.Link>
                    <Nav.Link as={Link} to="/PokeInfo" >Poke Info</Nav.Link>
                </Nav>
            </Container>
        </Navbar>
    );
}

export default NavigationBar