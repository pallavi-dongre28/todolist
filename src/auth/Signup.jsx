
import React from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { Form, Button, Container, Row, Col, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import './Signup.css';

const Signup = () => {
  const navigate = useNavigate();

  const validationSchema = Yup.object().shape({
    username: Yup.string().max(50).required("Username is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string().matches(/[A-Z]/, "Password must contain at least one uppercase letter")
      .matches(/[^a-zA-Z0-9]/, "Password must contain at least one special symbol")
      .required("Password is required"),
  });

  const handleSubmit = (values) => {
    console.log("Signup Data:", values);

    // after signup → go to login page
    navigate("/login");
  };

  return (
    <div id='container' > 
      <Container className="d-flex justify-content-center align-items-center vh-100">
        <Row>
          <Col>
            <Card className="p-4 shadow" style={{ width: "480px", height: "500px" }}>
              <h1 className="text-center mb-4 text-primary">Signup</h1>

              <Formik
                initialValues={{ username: "", email: "", password: "" }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ handleChange, handleSubmit, errors, touched }) => (
                  <Form onSubmit={handleSubmit}>
                    {/* Username */}
                    <Form.Group className="mb-3">
                      <Form.Label>Username</Form.Label>
                      <Form.Control
                        type="text"
                        name="username"
                        placeholder="Enter username"
                        onChange={handleChange}
                      />
                      {errors.username && touched.username && (
                        <small className="text-danger">{errors.username}</small>
                      )}
                    </Form.Group>

                    {/* Email */}
                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="Enter email"
                        onChange={handleChange}
                      />
                      {errors.email && touched.email && (
                        <small className="text-danger">{errors.email}</small>
                      )}
                    </Form.Group>

                    {/* Password */}
                    <Form.Group className="mb-3">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        placeholder="Enter password"
                        onChange={handleChange}
                      />
                      {errors.password && touched.password && (
                        <small className="text-danger">{errors.password}</small>
                      )}
                    </Form.Group>

                    <Button variant="outline-primary" className="w-100" type="submit">
                      Signup
                    </Button>

                    {/* LOGIN LINK HERE */}
                    <p className="mt-3 text-center text-dark">
                      Already have an account?{" "}
                      <span
                        style={{ color: "blue", cursor: "pointer" }}
                        onClick={() => navigate("/login")}
                      >
                        Login
                      </span>
                    </p>
                  </Form>
                )}
              </Formik>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Signup;

