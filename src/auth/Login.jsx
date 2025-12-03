
import React from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { Form, Button, Container, Row, Col, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import './Login.css'

const Login = () => {
  const navigate = useNavigate();

  const validationSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  const handleLogin = (values) => {
    console.log("Login Data:", values);
    navigate("/tasktracker");
  };

  return (
    <div id='container'>
        <Container className="mt-5">
      <Row className="justify-content-md-center align-items-center vh-100">
        <Col md={6}>
          <Card className="p-4 shadow" style={{ width: "480px", height: "400px" }}>
            <Card.Body>
              <h1 className="text-center mb-4 text-primary">Login</h1>

              <Formik
                initialValues={{ email: "", password: "" }}
                validationSchema={validationSchema}
                onSubmit={handleLogin}
              >
                {({ handleChange, handleSubmit, values, errors, touched }) => (
                  <Form onSubmit={handleSubmit}>
                    {/* Email */}
                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={values.email}
                        onChange={handleChange}
                        isInvalid={touched.email && !!errors.email}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.email}
                      </Form.Control.Feedback>
                    </Form.Group>

                    {/* Password */}
                    <Form.Group className="mb-3">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        value={values.password}
                        onChange={handleChange}
                        isInvalid={touched.password && !!errors.password}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.password}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <div className="d-grid">
                      <Button type="submit" variant="primary">
                        Login
                      </Button>
                    </div>

                    {/* SIGNUP LINK */}
                    <p className="mt-3 text-center">
                      Don't have an account?{" "}
                      <span
                        style={{ color: "blue", cursor: "pointer" }}
                        onClick={() => navigate("/")}
                      >
                        Signup
                      </span>
                    </p>
                  </Form>
                )}
              </Formik>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
    </div>
    
  );
};

export default Login;


