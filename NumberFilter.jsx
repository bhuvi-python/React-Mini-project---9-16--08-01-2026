function NumberFilter() {
  const numbers = [10, 15, 22, 35, 40, 51, 66];

  const evenNumbers = numbers.filter((num) => num % 2 === 0);

  return (
    <div>
      <h2>Even Numbers</h2>
      <ul>
        {evenNumbers.map((num, index) => (
          <li
            key={index}
            style={{
              color: "blue",
              fontWeight: "bold",
              marginBottom: "5px",
            }}
          >
            {num}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NumberFilter;
