const PageHeader = ({ title, children }) => (
  <section className="page-header">
    <h1>{title}</h1>
    {children}
  </section>
);

export default PageHeader;
