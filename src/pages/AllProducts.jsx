import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import { Row,Col } from 'react-bootstrap'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom'

function AllProducts() {

  const baseUrl = 'https://dummyjson.com/products'

  const [products,setProducts]=useState([])

  const getData=async ()=>{
    const response =await fetch(baseUrl) 
    // console.log(response)
    const productData = await response.json()
    console.log(productData.products);
    setProducts(productData.products)
    
  }

  useEffect(()=>{
    getData()
  },[])
  console.log(products);
  
  return (
    <div>
      <section className='bg-dark text-light'>
        <h1 className='text-center p-5'>All Products</h1>
        <Row className='text-center p-5'>
          {
            products.length>0?
            products.map((items)=>(
              <Col className='m-3'>
            <Link to={`/viewproducts/${items.id}`} style={{textDecoration:'none'}}>
              <Card style={{ width: '18rem' }} className='text-center shadow'>
              <Card.Img variant="top" src={items.thumbnail} />
              <Card.Body>
                <Card.Title>{items.title}</Card.Title>
                <Card.Body>$ {items.price}</Card.Body>
                <Button variant="primary">Buy now</Button>
              </Card.Body>
            </Card>
            </Link>
          </Col>
            )):"Empty"
          }
        </Row>
      </section>
    </div>
  )
}

export default AllProducts