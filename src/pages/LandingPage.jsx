import React from 'react'
import { Button,Col,Row } from 'react-bootstrap'
import Carousel from 'react-bootstrap/Carousel';
import { Link } from 'react-router-dom'
function LandingPage() {
  return (
    <div>
      <section>
         <Carousel>
      <Carousel.Item>
        <img src='supermarket-4052658_1920.jpg' width={'100%'} height={'600px'} alt="" />
        {/* <ExampleCarouselImage text="First slide" /> */}
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
                <img src='shop-4527402_1920.jpg' width={'100%'} height={'600px'} alt="" />
        {/* <ExampleCarouselImage text="Second slide" /> */}
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src='bazaar-1853361_1920.jpg' width={'100%'} height={'600px'} alt="" />
        {/* <ExampleCarouselImage text="Third slide" /> */}
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
      </section>

      <Row className='bg-dark text-light'>
        <Col >
          <img src="/woman-4335235_1920.jpg" width={'300px'} height={'400px'} alt="" />
        </Col>
        <Col className='p-5'>
        <h1>ShOpway</h1>
        <h3>Make easy</h3>
        <Link to={'/products'}>
          <Button>Get Started</Button>
        </Link>
        </Col>
      </Row>
      <Row>
        <img src="sale-3078216_1920.jpg" alt="" />
      </Row>
    </div>
  )
}

export default LandingPage