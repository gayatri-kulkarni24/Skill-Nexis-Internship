
function Card({ name, course, description }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <h4>{course}</h4>
      <p>{description}</p>
    </div>
  );
}

export default Card;
