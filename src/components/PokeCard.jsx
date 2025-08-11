import { Card, Row, Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { useFavPokemonContext } from "../context/FavContext";
import "./../custom_css/PokeCard.css"

function PokeCard({Poke}) {

    const { AddToFavorites, RemoveFromFavorites, IsFavorite } = useFavPokemonContext();

    const favorite = IsFavorite(Poke.id);

    function handleClick(e) {
        e.preventDefault()

        if(favorite) RemoveFromFavorites(Poke.id)
        else AddToFavorites(Poke)
    }

    return (
        <Card style={{width:"18rem"}} className="position-relative" >
            <Button onClick={handleClick} variant="outline-secondary" className="favorite-btn" >{favorite ? "❤️" : "🤍"}</Button>
            <Card.Img variant="top" src={Poke.sprites.front_default} />
            <hr />
            <Card.Body className="text-center">
                <Card.Title>{Poke.name}</Card.Title>
                <Card.Text>
                    <Row xs={2} md={2} lg={2} className="g-1">
                        <Col className="mb-2">Größe: </Col>
                        <Col className="mb-2">Gewicht: </Col>

                        <Col className="mb-2">{Poke.height / 10} m</Col>
                        <Col className="mb-2">{Poke.weight / 10} Kg</Col>
                    </Row>
                </Card.Text>
            </Card.Body>
        </Card>
    )
}

export default PokeCard