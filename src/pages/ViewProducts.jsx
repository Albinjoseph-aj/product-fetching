import React from 'react'
import { Button,Col,Row } from 'react-bootstrap'
import { useState,useEffect } from 'react';
import{ useParams } from 'react-router-dom'

function ViewProducts() {

  const {id} = useParams()
  console.log(id);

  const baseUrl = `https://dummyjson.com/products/${id}`

  const [products,setProducts]=useState({})

  const getData=async ()=>{
    const response= await fetch(baseUrl)
    console.log(response);
    const productData= await response.json()
    console.log(productData);
    setProducts(productData)
  }
  
  useEffect(()=>{
    getData()
  },[])
  return (
    <div>
      <Row className='text-center p-5'>
        <Col>
           <img src={products.thumbnail} alt="" />
        </Col>
        <Col className='p-5'>
          <h1>{products.title}</h1>
          <h2>${products.price}</h2>
          <p>{products.description}</p>
          <Row>
            <Col><Button>Add to cart</Button></Col>
            <Col><Button>Add to cart</Button></Col>
          </Row>
        </Col>
      </Row>
    </div>
  )
}

export default ViewProducts