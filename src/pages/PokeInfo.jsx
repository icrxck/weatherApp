import { useState, useEffect } from "react"
import { Container, InputGroup } from "react-bootstrap"
import { Form, Button } from "react-bootstrap"
import { Row, Col } from "react-bootstrap"
import PokeCard from "../components/PokeCard"
import { GetPokemonInfo } from "../services/api"

function PokeInfo() {

    const [Input, SetInput] = useState("")
    const [PokemonData, SetPokemonData] = useState(null)

    const default_data = {
        id: "10",
        name: "Default",
        height: 10,
        weight: 100,
        sprites: {
            front_default: "https://via.placeholder.com/96x96?text=Loading"
        }
    }

    useEffect(() => {
        SetPokemonData(default_data)
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()

        if(!Input.trim()) return

        const data = await GetPokemonInfo(Input)
        if(data === null) {
            SetPokemonData(default_data)
            console.log("placeholder data shown")
        } else {
            SetPokemonData(data)
            console.log("real data shown")
        }

    }

    return (
        <Container className="mt-5 d-flex gap-2 justify-content-center">
            <>
            <Row xs={1} md={1} lg={1} className="g-4">
                <Col className="d-flex justify-content-center">
                    <Form>
                        <InputGroup size="md">
                            <Form.Group controlId="searchForm">
                                <Form.Control type="text"
                                    placeholder="Search Pokemon" 
                                    required
                                    onChange={e => SetInput(e.target.value)}
                                    value={Input} />
                            </Form.Group>
                            <Button onClick={handleSubmit} variant="primary">
                                Search
                            </Button>
                        </InputGroup>  
                    </Form>
                </Col>
                <Col className="d-flex justify-content-center">
                    { PokemonData && <PokeCard Poke={PokemonData} />}
                </Col>
            </Row>
            </>
        </Container>
    )
}

export default PokeInfo