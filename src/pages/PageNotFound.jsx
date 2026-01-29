import React from 'react'
import { Col,Row } from 'react-bootstrap'

function PageNotFound() {
  return (
    <div>
      <Row>
        <Col>
          <h1>404</h1>
          <h1>Page Not Found</h1>
        </Col>

        <Col>
          <img src="oip.jpg" width={'100%'} alt="" />
        </Col>
      </Row>
    </div>
  )
}

export default PageNotFound