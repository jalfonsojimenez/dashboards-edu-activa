function Card({ title, className = "", children }) {
  return (
    <div className={`card ${className}`}>
      {title ? <h3 className="card-title">{title}</h3> : null}
      {children}
    </div>
  );
}

export default Card;
