export default function NotFound() {
  return (
    <div className="notfound">
      <span className="overline">
        404 / Have every effect applied at the same time
      </span>
      <h1>How did we get here?</h1>
      <p className="lede">(do you get the reference?)</p>
      <div className="home-actions">
        <a className="btn" data-variant="primary" href="#/components">
          <i className="ico" data-i="layers"></i>Components
        </a>
        <a className="btn" data-variant="outline" href="#/docs/getting-started">
          <i className="ico" data-i="rocket"></i>Getting started
        </a>
        <a className="btn" data-variant="ghost" href="#/">
          <i className="ico" data-i="layout-grid"></i>Home
        </a>
      </div>
    </div>
  );
}
