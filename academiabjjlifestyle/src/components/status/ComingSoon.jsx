import { Link } from "react-router-dom";

const ComingSoon = ({ title }) => (
  <section className="page-header">
    <h1>{title}</h1>
    <p>This page is coming soon.</p>
    <p><Link to="/">Back to Home</Link></p>
  </section>
);

export default ComingSoon;
