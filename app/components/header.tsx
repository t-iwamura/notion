import { Container } from "react-bootstrap";

export default function Header({ children }) {
  return (
    <Container className="px-0">
      <div style={{ marginTop: "10px" }}>
        <h1>{children}</h1>
      </div>
    </Container>
  );
}
