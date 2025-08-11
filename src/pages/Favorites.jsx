import { Container } from "react-bootstrap";
import { useFavPokemonContext } from "../context/FavContext"
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import PokeCard from "../components/PokeCard";

function Favorites() {

    const { Favorites } = useFavPokemonContext();

        if(Favorites.length !== 0) {
            return (
                <Container className='mt-5'>
                    <Row xs={1} md={2} lg={3} className='g-4'>
                        {Favorites.map((card) => (
                            <Col key={card.id}>
                                {Favorites && <PokeCard Poke={card} />}
                            </Col>
                        ))}
                    </Row>
                </Container>
            )
        } else {
            console.log("hi")
            return (
                <Container className="text-center">
                    No Favorites addede yet.
                </Container>
            )
        }
}

export default Favorites