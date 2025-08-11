import { Container, Row } from 'react-bootstrap'
import { GetFullPokemonData, GetPokemon, GetPokemonCount} from '../services/api'
import PokeCard from '../components/PokeCard';

import Col from 'react-bootstrap/Col';
import { useEffect, useState } from 'react';

function Home() {

    const [PokemonData, SetPokemonData] = useState([]);

    useEffect(() => {
        const getData = async () => {
            try {
                const data = await GetFullPokemonData(6);
                SetPokemonData(data);
                console.log(data)
            } catch (err) {
                console.log(err);
            }
        }
        getData(); 
    }, []);

    return (
        <Container className='mt-5'>
            <Row xs={1} md={2} lg={3} className='g-4'>
                {PokemonData.map((card) => (
                    <Col key={card.id}>
                        {PokemonData && <PokeCard Poke={card} />}
                    </Col>
                ))}
            </Row>
        </Container>
    )
}

export default Home